'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { createVertebralBodyGeometry } from '@/lib/anatomy';
import { ASSET_PATHS } from '@/config/assets';
import { OptionalGlbModel } from './OptionalGlbModel';

/**
 * Focused close-up 3D visualization of two adjacent lumbar vertebrae,
 * intervertebral disc, and emerging nerve root to calmly explain possible
 * mechanical irritation or compression around the nerve root.
 */
export function NervePathModel({
  modelUrl = ASSET_PATHS.models.nerveRootDetail,
}: {
  modelUrl?: string | null;
}) {
  const pulseRing1 = useRef<THREE.Mesh>(null);
  const pulseRing2 = useRef<THREE.Mesh>(null);
  const bulgeRef = useRef<THREE.Mesh>(null);
  const nerveMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const geoms = useMemo(() => {
    const vTop = createVertebralBodyGeometry(1.52, 0.36);
    const vBot = createVertebralBodyGeometry(1.56, 0.36);
    const disc = createVertebralBodyGeometry(1.58, 0.22);

    const rootCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.08, 0.55, -0.35),
      new THREE.Vector3(-0.48, 0.12, -0.44),
      new THREE.Vector3(-0.98, -0.36, -0.34),
      new THREE.Vector3(-1.38, -0.92, -0.18),
    ]);
    const rootCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.08, 0.55, -0.35),
      new THREE.Vector3(0.50, 0.08, -0.42),
      new THREE.Vector3(1.02, -0.40, -0.32),
      new THREE.Vector3(1.42, -0.96, -0.16),
    ]);

    const canalCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.35, -0.38),
      new THREE.Vector3(0, 0.0, -0.40),
      new THREE.Vector3(0, -1.35, -0.38),
    ]);

    const rootL = new THREE.TubeGeometry(rootCurveL, 52, 0.064, 20, false);
    const rootR = new THREE.TubeGeometry(rootCurveR, 52, 0.068, 20, false);
    const canal = new THREE.TubeGeometry(canalCurve, 44, 0.12, 20, false);

    return { vTop, vBot, disc, rootL, rootR, canal };
  }, []);

  useEffect(() => {
    return () => {
      geoms.vTop.dispose();
      geoms.vBot.dispose();
      geoms.disc.dispose();
      geoms.rootL.dispose();
      geoms.rootR.dispose();
      geoms.canal.dispose();
    };
  }, [geoms]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const wave = (Math.sin(t * 2.0) + 1) * 0.5;

    if (bulgeRef.current) {
      const s = 1 + wave * 0.24;
      bulgeRef.current.scale.set(s, 0.92, s);
    }
    if (nerveMatRef.current) {
      nerveMatRef.current.emissiveIntensity = 1.2 + wave * 1.15;
    }
    if (pulseRing1.current) {
      const p1 = (t * 0.55) % 1;
      const sc = 0.7 + p1 * 1.65;
      pulseRing1.current.scale.set(sc, sc, sc);
      (pulseRing1.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - p1) * 0.52;
    }
    if (pulseRing2.current) {
      const p2 = (t * 0.55 + 0.5) % 1;
      const sc = 0.7 + p2 * 1.65;
      pulseRing2.current.scale.set(sc, sc, sc);
      (pulseRing2.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - p2) * 0.42;
    }
  });

  const procedural = (
    <group rotation={[0.14, -0.58, 0]}>
      {/* Upper Vertebra (L4) */}
      <mesh geometry={geoms.vTop} position={[0, 0.52, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#DFD7C4" roughness={0.58} metalness={0.04} />
      </mesh>
      {/* Lower Vertebra (L5) */}
      <mesh geometry={geoms.vBot} position={[0, -0.52, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#D8CFBB" roughness={0.58} metalness={0.04} />
      </mesh>

      {/* Cool Clinical Blue Intervertebral Disc matching VedSatya medical diagram */}
      <mesh geometry={geoms.disc} position={[0, 0, 0]}>
        <meshPhysicalMaterial
          color="#5C95C2"
          roughness={0.34}
          metalness={0.04}
          clearcoat={0.6}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Subtle Localized Disc Stress Indicator */}
      <mesh ref={bulgeRef} position={[0.42, 0.0, -0.26]}>
        <sphereGeometry args={[0.21, 28, 28]} />
        <meshPhysicalMaterial
          color="#E86A33"
          emissive="#D94E1F"
          emissiveIntensity={0.9}
          roughness={0.3}
          transparent
          opacity={0.82}
        />
      </mesh>

      {/* Central Spinal Canal / Cauda Equina Sheath */}
      <mesh geometry={geoms.canal}>
        <meshStandardMaterial
          color="#E7CCA0"
          emissive="#8F632C"
          emissiveIntensity={0.45}
          roughness={0.35}
          transparent
          opacity={0.72}
        />
      </mesh>

      {/* Left Nerve Root (Calm Neutral) */}
      <mesh geometry={geoms.rootL}>
        <meshStandardMaterial
          color="#E4C18B"
          emissive="#986E38"
          emissiveIntensity={0.62}
          roughness={0.3}
        />
      </mesh>

      {/* Right Nerve Root (Highlighted Irritation Zone) */}
      <mesh geometry={geoms.rootR}>
        <meshStandardMaterial
          ref={nerveMatRef}
          color="#F7C46C"
          emissive="#E28228"
          emissiveIntensity={1.6}
          roughness={0.24}
        />
      </mesh>

      {/* Concentric Subtle Educational Ripple Rings */}
      <mesh ref={pulseRing1} position={[0.56, 0.02, -0.34]} rotation={[0.15, 0.55, 0]}>
        <ringGeometry args={[0.22, 0.25, 48]} />
        <meshBasicMaterial
          color="#F2AA4F"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={pulseRing2} position={[0.56, 0.02, -0.34]} rotation={[0.15, 0.55, 0]}>
        <ringGeometry args={[0.22, 0.25, 48]} />
        <meshBasicMaterial
          color="#F2AA4F"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Architectural Calibration Hairline Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <ringGeometry args={[1.55, 1.565, 96]} />
        <meshBasicMaterial
          color="#B99A65"
          transparent
          opacity={0.26}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );

  return <OptionalGlbModel url={modelUrl} fallback={procedural} />;
}
