'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  createFemurCurve,
  createIliacWingGeometry,
  createNerveRootCurves,
  createSacrumGeometry,
  createSciaticPathCurve,
  createVertebralBodyGeometry,
} from '@/lib/anatomy';
import { ASSET_PATHS } from '@/config/assets';
import { OptionalGlbModel } from './OptionalGlbModel';

interface SpineModelProps {
  /** 0 -> 1 illumination intensity along the sciatic nerve pathway */
  nerveGlowProgress?: number;
  /** Emphasize the right-side nerve root region (Section 03 bridge) */
  focusHighlight?: number;
  modelUrl?: string | null;
}

const VERTEBRAE_LEVELS = [
  { id: 'L1', y: 2.38, z: -0.08, rx: 0.06, scale: 0.86 },
  { id: 'L2', y: 1.94, z: -0.02, rx: 0.02, scale: 0.92 },
  { id: 'L3', y: 1.48, z: 0.03, rx: -0.02, scale: 0.98 },
  { id: 'L4', y: 1.02, z: 0.04, rx: -0.07, scale: 1.05 },
  { id: 'L5', y: 0.56, z: 0.0, rx: -0.14, scale: 1.12 },
];

/**
 * Anatomically structured procedural lumbar spine, sacrum, pelvis,
 * proximal femurs, lumbar/sacral nerve roots, and glowing bilateral sciatic nerve trunks.
 * Accepts a replaceable GLB model via `ASSET_PATHS.models.lumbarSpine`.
 */
export function SpineModel({
  nerveGlowProgress = 0.8,
  focusHighlight = 0,
  modelUrl = ASSET_PATHS.models.lumbarSpine,
}: SpineModelProps) {
  const pulseMatRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const ringRef = useRef<THREE.Mesh>(null);

  const geometries = useMemo(() => {
    const vBody = createVertebralBodyGeometry(1, 0.25);
    const disc = createVertebralBodyGeometry(1.03, 0.11);
    const iliac = createIliacWingGeometry();
    const sacrum = createSacrumGeometry();

    const sciaticL = new THREE.TubeGeometry(createSciaticPathCurve(-1), 64, 0.052, 16, false);
    const sciaticR = new THREE.TubeGeometry(createSciaticPathCurve(1), 64, 0.052, 16, false);

    // Subtle outer sheath glow tubes
    const sheathL = new THREE.TubeGeometry(createSciaticPathCurve(-1), 56, 0.088, 14, false);
    const sheathR = new THREE.TubeGeometry(createSciaticPathCurve(1), 56, 0.088, 14, false);

    const rootsL = createNerveRootCurves(-1).map((r) => ({
      ...r,
      geom: new THREE.TubeGeometry(r.curve, 28, r.isPrimaryHighlight ? 0.032 : 0.022, 12, false),
    }));
    const rootsR = createNerveRootCurves(1).map((r) => ({
      ...r,
      geom: new THREE.TubeGeometry(r.curve, 28, r.isPrimaryHighlight ? 0.032 : 0.022, 12, false),
    }));

    const femurL = new THREE.TubeGeometry(createFemurCurve(-1), 36, 0.135, 16, false);
    const femurR = new THREE.TubeGeometry(createFemurCurve(1), 36, 0.135, 16, false);

    return { vBody, disc, iliac, sacrum, sciaticL, sciaticR, sheathL, sheathR, rootsL, rootsR, femurL, femurR };
  }, []);

  useEffect(() => {
    return () => {
      geometries.vBody.dispose();
      geometries.disc.dispose();
      geometries.iliac.dispose();
      geometries.sacrum.dispose();
      geometries.sciaticL.dispose();
      geometries.sciaticR.dispose();
      geometries.sheathL.dispose();
      geometries.sheathR.dispose();
      geometries.femurL.dispose();
      geometries.femurR.dispose();
      geometries.rootsL.forEach((r) => r.geom.dispose());
      geometries.rootsR.forEach((r) => r.geom.dispose());
    };
  }, [geometries]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const basePulse = 1.1 + Math.sin(t * 2.4) * 0.35;
    const intensity = (0.65 + nerveGlowProgress * 1.45) * basePulse + focusHighlight * 0.85;
    pulseMatRefs.current.forEach((m) => {
      if (m) m.emissiveIntensity = intensity;
    });
    if (ringRef.current) {
      const s = 1 + Math.sin(t * 2.2) * 0.14;
      ringRef.current.scale.set(s, s, s);
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (0.28 + Math.sin(t * 2.2) * 0.12) * Math.max(nerveGlowProgress, focusHighlight);
    }
  });

  const boneMaterialProps = {
    color: '#DED6C4',
    roughness: 0.62,
    metalness: 0.04,
    envMapIntensity: 0.72,
  };

  const proceduralSpine = (
    <group position={[0, 0.25, 0]}>
      {/* Lumbar Vertebrae L1–L5 & Intervertebral Discs */}
      {VERTEBRAE_LEVELS.map((v, i) => (
        <group key={v.id} position={[0, v.y, v.z]} rotation={[v.rx, 0, 0]}>
          {/* Main Vertebral Body */}
          <mesh
            geometry={geometries.vBody}
            scale={[v.scale, v.scale, v.scale]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial {...boneMaterialProps} />
          </mesh>

          {/* Posterior Spinous Process */}
          <mesh position={[0, -0.02, -0.34 * v.scale]} rotation={[-0.38, 0, 0]} castShadow>
            <boxGeometry args={[0.10 * v.scale, 0.22 * v.scale, 0.34 * v.scale]} />
            <meshStandardMaterial {...boneMaterialProps} />
          </mesh>

          {/* Left & Right Transverse Processes */}
          <mesh position={[-0.38 * v.scale, 0.02, -0.18 * v.scale]} rotation={[0, 0.24, 0.18]}>
            <cylinderGeometry args={[0.048, 0.064, 0.32 * v.scale, 12]} />
            <meshStandardMaterial {...boneMaterialProps} />
          </mesh>
          <mesh position={[0.38 * v.scale, 0.02, -0.18 * v.scale]} rotation={[0, -0.24, -0.18]}>
            <cylinderGeometry args={[0.048, 0.064, 0.32 * v.scale, 12]} />
            <meshStandardMaterial {...boneMaterialProps} />
          </mesh>

          {/* Intervertebral Disc below vertebra */}
          <mesh
            geometry={geometries.disc}
            position={[0, -0.23, 0]}
            scale={[v.scale * 0.99, 1, v.scale * 0.99]}
          >
            <meshPhysicalMaterial
              color={i === 3 ? '#D67B48' : '#659BC4'}
              emissive={i === 3 ? '#C84E1D' : '#194A78'}
              emissiveIntensity={i === 3 ? 0.4 + focusHighlight * 0.65 : 0.18}
              roughness={0.38}
              transparent
              opacity={0.9}
            />
          </mesh>
        </group>
      ))}

      {/* Sacrum */}
      <mesh
        geometry={geometries.sacrum}
        position={[0, -0.18, -0.14]}
        rotation={[-0.16, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial {...boneMaterialProps} color="#D8CFBB" />
      </mesh>

      {/* Left & Right Iliac Pelvis Wings — solid matte bone avoids back-face ghosting */}
      <mesh
        geometry={geometries.iliac}
        position={[-0.78, -0.26, -0.02]}
        rotation={[0.08, 0.34, 0.04]}
        scale={[-1, 1, 1]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          {...boneMaterialProps}
          color="#CFC6B2"
          roughness={0.68}
        />
      </mesh>
      <mesh
        geometry={geometries.iliac}
        position={[0.78, -0.26, -0.02]}
        rotation={[0.08, -0.34, -0.04]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          {...boneMaterialProps}
          color="#CFC6B2"
          roughness={0.68}
        />
      </mesh>

      {/* Femoral Heads & Proximal Thigh Bones */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 0.72, -0.62, 0.04]}>
            <sphereGeometry args={[0.21, 24, 24]} />
            <meshStandardMaterial {...boneMaterialProps} color="#C7BEA9" />
          </mesh>
          <mesh
            geometry={side === -1 ? geometries.femurL : geometries.femurR}
            receiveShadow
          >
            <meshStandardMaterial
              {...boneMaterialProps}
              color="#BEB5A0"
              roughness={0.72}
            />
          </mesh>
        </group>
      ))}

      {/* Bilateral Sciatic Nerve Trunks (Warm Golden-Amber Emissive) */}
      <mesh geometry={geometries.sciaticL}>
        <meshStandardMaterial
          ref={(el) => {
            pulseMatRefs.current[0] = el;
          }}
          color="#F0B15A"
          emissive="#D97C2A"
          emissiveIntensity={1.6}
          roughness={0.28}
        />
      </mesh>
      <mesh geometry={geometries.sciaticR}>
        <meshStandardMaterial
          ref={(el) => {
            pulseMatRefs.current[1] = el;
          }}
          color="#F6BE68"
          emissive="#E5892E"
          emissiveIntensity={1.9}
          roughness={0.26}
        />
      </mesh>

      {/* Translucent Atmospheric Glow Sheaths along Sciatic Course */}
      <mesh geometry={geometries.sheathL}>
        <meshBasicMaterial
          color="#E79B42"
          transparent
          opacity={0.14 * nerveGlowProgress}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh geometry={geometries.sheathR}>
        <meshBasicMaterial
          color="#F2AA4F"
          transparent
          opacity={0.22 * nerveGlowProgress}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Lumbar & Sacral Nerve Roots */}
      {[...geometries.rootsL, ...geometries.rootsR].map((r, idx) => (
        <mesh key={idx} geometry={r.geom}>
          <meshStandardMaterial
            color={r.isPrimaryHighlight ? '#F2B864' : '#BFA174'}
            emissive={r.isPrimaryHighlight ? '#D97C2A' : '#6A512A'}
            emissiveIntensity={r.isPrimaryHighlight ? 1.35 * nerveGlowProgress : 0.4}
            roughness={0.32}
          />
        </mesh>
      ))}

      {/* Subtle L4–L5 Nerve Root Focus Halo */}
      <mesh ref={ringRef} position={[0.38, 0.72, 0.08]} rotation={[0, 0.25, 0]}>
        <ringGeometry args={[0.26, 0.30, 48]} />
        <meshBasicMaterial
          color="#F1AE56"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );

  return <OptionalGlbModel url={modelUrl} fallback={proceduralSpine} />;
}
