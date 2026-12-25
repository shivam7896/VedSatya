'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { scrollState } from '@/hooks/useScrollAnimation';
import { SITE_CONFIG } from '@/config/site';
import { ASSET_PATHS } from '@/config/assets';
import { ProductModel } from './ProductModel';
import { SpineModel } from './SpineModel';
import { NervePathModel } from './NervePathModel';
import { BotanicalScene3D } from './BotanicalScene3D';
import { IngredientModel } from './IngredientModel';
import { ProductFinale } from './ProductFinale';
import { WebGLFallback } from './WebGLFallback';

const COLOR_DARK = new THREE.Color('#06142B');
const COLOR_FOREST = new THREE.Color('#0D325D');
const COLOR_SAGE_MID = new THREE.Color('#4B7E9A');
const COLOR_CREAM_MID = new THREE.Color('#CFE0EE');
const COLOR_IVORY = new THREE.Color('#F2F6FA');
const COLOR_KEY_DARK = new THREE.Color('#F2F7FD');
const COLOR_KEY_LIGHT = new THREE.Color('#FFFFFF');

const tempVec = new THREE.Vector3();
const tempLook = new THREE.Vector3();
const tempColor = new THREE.Color();

/** Smooth multi-stop botanical color ramp avoiding muddy grey mid-tones */
function evaluateBgColor(lf: number, sciWeight: number, out: THREE.Color) {
  if (lf < 0.35) {
    const t = lf / 0.35;
    out.copy(COLOR_DARK).lerp(COLOR_FOREST, Math.max(sciWeight * 0.42, t));
  } else if (lf < 0.65) {
    const t = (lf - 0.35) / 0.3;
    out.copy(COLOR_FOREST).lerp(COLOR_SAGE_MID, t);
  } else if (lf < 0.85) {
    const t = (lf - 0.65) / 0.2;
    out.copy(COLOR_SAGE_MID).lerp(COLOR_CREAM_MID, t);
  } else {
    const t = (lf - 0.85) / 0.15;
    out.copy(COLOR_CREAM_MID).lerp(COLOR_IVORY, t);
  }
}

function SceneDirector({
  isMobile,
  onIngredientChange,
  onDosageChange,
}: {
  isMobile: boolean;
  onIngredientChange?: (index: number) => void;
  onDosageChange?: (form: 'bottle' | 'capsule' | 'oil' | 'powder') => void;
}) {
  const { camera, scene } = useThree();
  const heroGroupRef = useRef<THREE.Group>(null);
  const spineGroupRef = useRef<THREE.Group>(null);
  const nerveGroupRef = useRef<THREE.Group>(null);
  const botGroupRef = useRef<THREE.Group>(null);
  const ingGroupRef = useRef<THREE.Group>(null);
  const formulaGroupRef = useRef<THREE.Group>(null);
  const finaleGroupRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const ambLightRef = useRef<THREE.AmbientLight>(null);

  const [activeIngIdx, setActiveIngIdx] = useState(0);
  const [dosagePreview, setDosagePreview] = useState<'bottle' | 'capsule' | 'oil' | 'powder'>('capsule');
  const [showFloorShadow, setShowFloorShadow] = useState(true);
  const lastIngRef = useRef(0);
  const lastDosageRef = useRef<'bottle' | 'capsule' | 'oil' | 'powder'>('capsule');
  const lastShadowRef = useRef(true);

  // Inertial damping refs for both weights AND intra-section progress
  // so every movement, rotation, and camera glide feels serene & unhurried
  const smoothW = useRef({
    hero: 1,
    sciatica: 0,
    science: 0,
    ayurveda: 0,
    ingredients: 0,
    formula: 0,
    trust: 0,
    finale: 0,
  });

  const smoothP = useRef({
    hero: 0,
    sciatica: 0,
    science: 0,
    formula: 0,
    finale: 0,
  });

  // Closer calibrated mist (near=6.4, far=11.8):
  // objects at z=0 (dist=5.8) are 100% razor-sharp; objects at z=-5.2 drift softly
  // into mist WITHOUT needing a harsh fast Z-rush across perspective!
  const fog = useMemo(() => new THREE.Fog('#06142B', 6.4, 11.8), []);
  useEffect(() => {
    scene.fog = fog;
    scene.background = COLOR_DARK.clone();
  }, [scene, fog]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = scrollState;

    // Balanced luxury damping: weighted & smooth without lagging behind scroll
    const wDamp = dt * 2.8;
    const pDamp = dt * 3.4;
    const sw = smoothW.current;
    sw.hero = THREE.MathUtils.lerp(sw.hero, s.weights.hero, wDamp);
    sw.sciatica = THREE.MathUtils.lerp(sw.sciatica, s.weights.sciatica, wDamp);
    sw.science = THREE.MathUtils.lerp(sw.science, s.weights.science, wDamp);
    sw.ayurveda = THREE.MathUtils.lerp(sw.ayurveda, s.weights.ayurveda, wDamp);
    sw.ingredients = THREE.MathUtils.lerp(sw.ingredients, s.weights.ingredients, wDamp);
    sw.formula = THREE.MathUtils.lerp(sw.formula, s.weights.formula, wDamp);
    sw.trust = THREE.MathUtils.lerp(sw.trust, s.weights.trust, wDamp);
    sw.finale = THREE.MathUtils.lerp(sw.finale, s.weights.finale, wDamp);

    const sp = smoothP.current;
    sp.hero = THREE.MathUtils.lerp(sp.hero, s.sections.hero, pDamp);
    sp.sciatica = THREE.MathUtils.lerp(sp.sciatica, s.sections.sciatica, pDamp);
    sp.science = THREE.MathUtils.lerp(sp.science, s.sections.science, pDamp);
    sp.formula = THREE.MathUtils.lerp(sp.formula, s.sections.formula, pDamp);
    sp.finale = THREE.MathUtils.lerp(sp.finale, s.sections.finale, pDamp);

    // 1. Multi-stop background & fog color transition
    const lf = s.lightFactor;
    evaluateBgColor(lf, sw.sciatica, tempColor);
    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(tempColor, dt * 3.2);
    }
    fog.color.lerp(tempColor, dt * 3.2);

    if (ambLightRef.current) {
      ambLightRef.current.intensity = THREE.MathUtils.lerp(0.48, 0.94, lf);
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(2.45, 2.05, lf);
      keyLightRef.current.color.lerp(lf > 0.5 ? COLOR_KEY_LIGHT : COLOR_KEY_DARK, dt * 2.2);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(1.65, 0.85, lf);
    }

    const wantsShadow =
      !isMobile &&
      (sw.hero > 0.65 || sw.formula > 0.65 || sw.finale > 0.65);
    if (wantsShadow !== lastShadowRef.current) {
      lastShadowRef.current = wantsShadow;
      setShowFloorShadow(wantsShadow);
    }

    // 2. Subtle Pointer Parallax
    const px = s.pointerX * (isMobile ? 0 : 0.12);
    const py = s.pointerY * (isMobile ? 0 : 0.08);

    // 3. Inertially Damped Weights & Progress
    const wHero = sw.hero;
    const wSci = sw.sciatica;
    const wScience = sw.science;
    const wAyu = sw.ayurveda;
    const wIng = sw.ingredients;
    const wForm = sw.formula;
    const wFin = sw.finale;

    const pHero = sp.hero;
    const pSci = sp.sciatica;
    const pScience = sp.science;
    const pFin = sp.finale;

    // 4. Silky Weighted Camera Choreography
    const baseZ = isMobile ? 7.6 : 5.8;
    const total = Math.max(
      0.001,
      wHero + wSci + wScience + wAyu + wIng + wForm + wFin + sw.trust
    );

    const camXTarget =
      (wHero * (0.14 * pHero) +
        wSci * (isMobile ? 0 : -0.68) +
        wScience * (isMobile ? 0 : 0.45) +
        wIng * (isMobile ? 0 : 0.36) +
        wForm * (isMobile ? 0 : -0.42) +
        wFin * (isMobile ? 0 : -0.45) +
        0 * (wAyu + s.weights.trust)) /
      total;

    const camYTarget =
      (wHero * 0.15 +
        wSci * THREE.MathUtils.lerp(0.62, -0.32, pSci) +
        wScience * THREE.MathUtils.lerp(0.2, -0.05, pScience) +
        wAyu * 0.05 +
        wIng * 0.05 +
        wForm * 0.08 +
        wFin * 0.12) /
      total;

    const camZTarget =
      (wHero * ((isMobile ? 7.1 : 5.5) - pHero * 0.45) +
        wSci * (isMobile ? 8.3 : 6.4) +
        wScience * (isMobile ? 6.8 : 5.15) +
        wAyu * (isMobile ? 7.8 : 6.2) +
        wIng * (isMobile ? 6.9 : 5.35) +
        wForm * (isMobile ? 7.4 : 5.85) +
        wFin * ((isMobile ? 7.5 : 5.95) + pFin * 0.25) +
        s.weights.trust * baseZ) /
      total;

    const lookXTarget =
      (wSci * (isMobile ? 0 : 0.36) +
        wScience * (isMobile ? 0 : -0.32) +
        wIng * (isMobile ? 0 : -0.26) +
        wForm * (isMobile ? 0 : 0.32) +
        wFin * (isMobile ? 0 : 0.34)) /
      total;

    const lookYTarget =
      (wSci * THREE.MathUtils.lerp(0.32, -0.35, pSci)) / total;

    tempVec.set(camXTarget + px, camYTarget + py, camZTarget);
    tempLook.set(lookXTarget, lookYTarget, 0);
    camera.position.lerp(tempVec, dt * 2.8);
    camera.lookAt(tempLook);

    // 5. Hero Bottle (Section 01) — drifts serenely into soft mist (no perspective rush!)
    if (heroGroupRef.current) {
      const e = wHero;
      heroGroupRef.current.visible = e > 0.012;
      if (heroGroupRef.current.visible) {
        const rest = 1 - e;
        heroGroupRef.current.position.x = isMobile ? 0 : THREE.MathUtils.lerp(1.42, 1.1, pHero) + rest * 0.28;
        heroGroupRef.current.position.y =
          (isMobile ? 0.85 : -0.05) + Math.sin(t * 0.72) * 0.07 + rest * 0.24;
        heroGroupRef.current.position.z = -rest * 5.2;
        heroGroupRef.current.rotation.y =
          -0.24 + pHero * Math.PI * 0.3 + Math.sin(t * 0.26) * 0.04;
        heroGroupRef.current.rotation.z = THREE.MathUtils.lerp(0.03, -0.02, pHero);
        heroGroupRef.current.scale.setScalar((isMobile ? 0.72 : 1.02) * (0.9 + e * 0.1));
      }
    }

    // 6. Anatomical Spine & Sciatic Nerve (Section 02) — gentle mist reveal
    if (spineGroupRef.current) {
      const e = wSci;
      spineGroupRef.current.visible = e > 0.012;
      if (spineGroupRef.current.visible) {
        const rest = 1 - e;
        spineGroupRef.current.position.x = isMobile ? 0 : 1.52 + rest * 0.3;
        spineGroupRef.current.position.y =
          THREE.MathUtils.lerp(-0.12, 0.44, pSci) - rest * 0.28;
        spineGroupRef.current.position.z = -rest * 5.4;
        spineGroupRef.current.rotation.y =
          THREE.MathUtils.lerp(2.92, 2.38, pSci) + Math.sin(t * 0.2) * 0.03;
        spineGroupRef.current.scale.setScalar((isMobile ? 0.7 : 0.98) * (0.9 + e * 0.1));
      }
    }

    // 7. Lumbar Nerve Root Close-Up (Section 03) — gentle mist reveal
    if (nerveGroupRef.current) {
      const e = wScience;
      nerveGroupRef.current.visible = e > 0.012;
      if (nerveGroupRef.current.visible) {
        const rest = 1 - e;
        nerveGroupRef.current.position.x = isMobile ? 0 : -1.35 - rest * 0.28;
        nerveGroupRef.current.position.y =
          (isMobile ? 0.55 : 0.02) - rest * 0.22;
        nerveGroupRef.current.position.z = -rest * 5.2;
        nerveGroupRef.current.rotation.y =
          THREE.MathUtils.lerp(-0.24, 0.36, pScience) + Math.sin(t * 0.18) * 0.03;
        nerveGroupRef.current.scale.setScalar((isMobile ? 0.7 : 1.04) * (0.9 + e * 0.1));
      }
    }

    // 8. Botanical Environment (Sections 04–05 only) — floats serenely out of warm mist
    if (botGroupRef.current) {
      const e = Math.max(wAyu, wIng * 0.45);
      botGroupRef.current.visible = e > 0.012;
      if (botGroupRef.current.visible) {
        const rest = 1 - e;
        botGroupRef.current.rotation.y = s.progress * 0.65;
        botGroupRef.current.position.y = -rest * 0.45;
        botGroupRef.current.position.z = -rest * 5.0;
        botGroupRef.current.scale.setScalar(0.88 + e * 0.14);
      }
    }

    // 9. Individual Ingredient Showcase (Section 05)
    if (ingGroupRef.current) {
      const e = wIng;
      ingGroupRef.current.visible = e > 0.012;
      if (ingGroupRef.current.visible) {
        const rest = 1 - e;
        ingGroupRef.current.position.x = isMobile ? 0 : -1.3 - rest * 0.22;
        ingGroupRef.current.position.y = isMobile ? 0.85 : 0.05;
        ingGroupRef.current.position.z = -rest * 5.1;
        ingGroupRef.current.scale.setScalar((isMobile ? 0.75 : 1.08) * (0.9 + e * 0.1));

        const idx = Math.min(
          SITE_CONFIG.ingredients.length - 1,
          Math.max(0, Math.round(s.ingredientFloat))
        );
        if (idx !== lastIngRef.current) {
          lastIngRef.current = idx;
          setActiveIngIdx(idx);
          onIngredientChange?.(idx);
        }
      }
    }

    // 10. Formula Bottle Showcase (Section 06)
    if (formulaGroupRef.current) {
      const e = wForm;
      formulaGroupRef.current.visible = e > 0.012;
      if (formulaGroupRef.current.visible) {
        const rest = 1 - e;
        const p = sp.formula;
        formulaGroupRef.current.position.x = isMobile ? 0 : 1.55 + rest * 0.24;
        formulaGroupRef.current.position.y =
          (isMobile ? 0.9 : -0.05) + Math.sin(t * 0.7) * 0.05;
        formulaGroupRef.current.position.z = -rest * 5.2;
        formulaGroupRef.current.rotation.y = p * Math.PI * 0.85 + t * 0.11;
        formulaGroupRef.current.scale.setScalar((isMobile ? 0.68 : 0.95) * (0.9 + e * 0.1));

        if (s.dosagePreview !== lastDosageRef.current) {
          lastDosageRef.current = s.dosagePreview;
          setDosagePreview(s.dosagePreview);
          onDosageChange?.(s.dosagePreview);
        }
      }
    }

    // 11. Final Hero Product Reveal (Section 08)
    if (finaleGroupRef.current) {
      const e = wFin;
      finaleGroupRef.current.visible = e > 0.012;
      if (finaleGroupRef.current.visible) {
        const rest = 1 - e;
        finaleGroupRef.current.position.x = isMobile ? 0 : 1.48 + rest * 0.22;
        finaleGroupRef.current.position.y =
          (isMobile ? 0.85 : -0.05) + Math.sin(t * 0.72) * 0.07;
        finaleGroupRef.current.position.z = -rest * 5.1;
        finaleGroupRef.current.rotation.y = -0.3 + pFin * 0.55 + Math.sin(t * 0.24) * 0.1;
        finaleGroupRef.current.scale.setScalar((isMobile ? 0.72 : 1.0) * (0.9 + e * 0.1));
      }
    }
  });

  const activeIngredient = SITE_CONFIG.ingredients[activeIngIdx] || SITE_CONFIG.ingredients[0];

  return (
    <>
      <ambientLight ref={ambLightRef} intensity={0.48} color="#F2F7FD" />
      <directionalLight
        ref={keyLightRef}
        position={[5, 6, 5]}
        intensity={2.45}
        color="#F2F7FD"
      />
      <directionalLight
        ref={rimLightRef}
        position={[-6, 3, -4]}
        intensity={1.65}
        color="#4EA3E3"
      />
      <pointLight position={[0, -3, 3]} intensity={0.62} color="#288E3F" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[4, 4, 4]}
          scale={[6, 8, 1]}
          color="#FFFFFF"
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[-5, 2, 2]}
          scale={[4, 7, 1]}
          color="#64B5F6"
        />
        <Lightformer
          form="ring"
          intensity={1.1}
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={8}
          color="#EBF3FA"
        />
        <Lightformer
          form="rect"
          intensity={0.8}
          position={[0, -4, 3]}
          scale={[10, 3, 1]}
          color="#3BA654"
        />
      </Environment>

      {/* Section 01: Hero Product */}
      <group ref={heroGroupRef} position={[isMobile ? 0 : 1.42, 0, 0]}>
        <ProductModel showAuraRing={true} />
      </group>

      {/* Section 02: Anatomical Spine & Sciatic Nerve */}
      <group ref={spineGroupRef} visible={false}>
        <SpineModel nerveGlowProgress={0.95} focusHighlight={0.4} />
      </group>

      {/* Section 03: Nerve Root Close-Up */}
      <group ref={nerveGroupRef} visible={false}>
        <NervePathModel />
      </group>

      {/* Section 04 (+ subtle framing in Section 05): 3D Botanical Environment */}
      <group ref={botGroupRef} visible={false}>
        <BotanicalScene3D particleCount={isMobile ? 55 : 135} opacity={0.95} />
      </group>

      {/* Section 05: Individual Ingredient Showcase */}
      <group ref={ingGroupRef} visible={false}>
        <IngredientModel
          specimenType={activeIngredient.specimenType}
          accentHex={activeIngredient.accentHex}
          modelUrl={
            activeIngredient.modelUrl ??
            ASSET_PATHS.models.ingredients[activeIngredient.id] ??
            null
          }
        />
      </group>

      {/* Section 06: Product Formula + Dosage Companion */}
      <group ref={formulaGroupRef} visible={false}>
        <ProductModel dosagePreview={dosagePreview} showAuraRing={true} />
      </group>

      {/* Section 08: Final Product Reveal */}
      <group ref={finaleGroupRef} visible={false}>
        <ProductFinale />
      </group>

      {/* Baked once (frames={1}) so it costs 0 GPU work per frame during scrolling */}
      {showFloorShadow && (
        <ContactShadows
          frames={1}
          resolution={256}
          position={[1.45, -2.18, 0]}
          opacity={0.28}
          scale={7.2}
          blur={3.0}
          far={4.2}
          color="#08120E"
        />
      )}
    </>
  );
}

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export function ExperienceCanvas({
  isMobile,
  onReady,
  onIngredientChange,
}: {
  isMobile: boolean;
  onReady?: () => void;
  onIngredientChange?: (idx: number) => void;
}) {
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) setWebglAvailable(false);
    } catch {
      setWebglAvailable(false);
    }
  }, []);

  if (!webglAvailable) {
    return <WebGLFallback />;
  }

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <WebGLErrorBoundary fallback={<WebGLFallback />}>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0.15, isMobile ? 7.6 : 5.5], fov: 38, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            alpha: false,
            stencil: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={() => {
            onReady?.();
          }}
        >
          <SceneDirector
            isMobile={isMobile}
            onIngredientChange={onIngredientChange}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
