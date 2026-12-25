'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { createBotanicalLeafGeometry, createTaperedRootGeometry } from '@/lib/botanicals';
import {
  createGlowSpriteTexture,
  createLeafVeinTexture,
  createOrganicBarkTexture,
} from '@/lib/textures';

interface BotanicalScene3DProps {
  /** Number of atmospheric botanical dust particles */
  particleCount?: number;
  /** Ambient opacity multiplier 0..1 */
  opacity?: number;
}

const LEAF_INSTANCES = [
  { pos: [-2.6, 1.1, -0.8], rot: [0.35, 0.55, -0.58], scale: 1.05, tint: '#1F7D34' },
  { pos: [2.7, 0.6, -1.1], rot: [-0.28, -0.62, 0.52], scale: 1.18, tint: '#2E9344' },
  { pos: [-1.8, -1.5, -0.4], rot: [0.55, 0.25, -1.15], scale: 0.88, tint: '#46A45A' },
  { pos: [2.1, -1.35, 0.2], rot: [0.22, -0.95, 0.85], scale: 0.92, tint: '#1A682B' },
  { pos: [0.3, 2.0, -1.8], rot: [0.75, 0.15, -0.15], scale: 1.32, tint: '#5AB06C' },
  { pos: [-3.2, -0.35, -1.5], rot: [0.18, 1.1, -0.45], scale: 1.1, tint: '#6CB97B' },
  { pos: [3.3, 1.65, -2.1], rot: [-0.4, -0.35, 0.92], scale: 0.95, tint: '#25873A' },
];

/**
 * Floating 3D botanical environment with sculpted curved leaves, organic roots,
 * subtle seeds, and atmospheric pollen particles for the Ayurvedic narrative.
 */
export function BotanicalScene3D({
  particleCount = 120,
  opacity = 1,
}: BotanicalScene3DProps) {
  const leafRefs = useRef<(THREE.Mesh | null)[]>([]);
  const rootGroupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const veinTex = useMemo(() => createLeafVeinTexture(), []);
  const barkTex = useMemo(() => createOrganicBarkTexture(), []);
  const glowTex = useMemo(() => createGlowSpriteTexture(), []);

  const leafGeom = useMemo(() => createBotanicalLeafGeometry(1.75, 0.62, 0.38, 0.11), []);

  const rootGeomMain = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, -0.8, -0.4),
      new THREE.Vector3(-0.65, -0.35, -0.25),
      new THREE.Vector3(0.15, 0.15, -0.15),
      new THREE.Vector3(0.95, 0.38, -0.35),
      new THREE.Vector3(1.55, 0.85, -0.5),
    ]);
    return createTaperedRootGeometry(curve, 0.16, 0.032, 36, 12, 0.11);
  }, []);

  const rootGeomBranch = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.15, 0.02, -0.2),
      new THREE.Vector3(0.18, -0.48, 0.02),
      new THREE.Vector3(0.68, -0.88, 0.14),
      new THREE.Vector3(1.1, -1.08, 0.02),
    ]);
    return createTaperedRootGeometry(curve, 0.095, 0.018, 24, 10, 0.12);
  }, []);

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 11;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6.8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5.2 - 0.5;
    }
    return arr;
  }, [particleCount]);

  useEffect(() => {
    return () => {
      veinTex.dispose();
      barkTex.dispose();
      glowTex.dispose();
      leafGeom.dispose();
      rootGeomMain.dispose();
      rootGeomBranch.dispose();
    };
  }, [veinTex, barkTex, glowTex, leafGeom, rootGeomMain, rootGeomBranch]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    leafRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const base = LEAF_INSTANCES[i];
      mesh.position.y = base.pos[1] + Math.sin(t * 0.55 + i * 1.3) * 0.14;
      mesh.rotation.z = base.rot[2] + Math.sin(t * 0.42 + i * 0.9) * 0.08;
      mesh.rotation.y = base.rot[1] + Math.cos(t * 0.36 + i * 0.7) * 0.07;
    });
    if (rootGroupRef.current) {
      rootGroupRef.current.rotation.y = Math.sin(t * 0.25) * 0.16;
      rootGroupRef.current.position.y = -0.35 + Math.sin(t * 0.48) * 0.08;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.03;
      particlesRef.current.rotation.x = Math.sin(t * 0.09) * 0.04;
    }
  });

  return (
    <group>
      {/* Sculpted Curved Medicinal Leaves */}
      {LEAF_INSTANCES.map((leaf, i) => (
        <mesh
          key={i}
          ref={(el) => {
            leafRefs.current[i] = el;
          }}
          geometry={leafGeom}
          position={leaf.pos as [number, number, number]}
          rotation={leaf.rot as [number, number, number]}
          scale={leaf.scale}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={leaf.tint}
            roughness={0.52}
            metalness={0.04}
            bumpMap={veinTex}
            bumpScale={0.045}
            side={THREE.DoubleSide}
            transparent={opacity < 0.99}
            opacity={opacity}
          />
        </mesh>
      ))}

      {/* Sculpted Herbal Root Specimen */}
      <group ref={rootGroupRef} position={[1.45, -0.35, -1.65]} scale={0.9}>
        <mesh geometry={rootGeomMain} castShadow receiveShadow>
          <meshStandardMaterial
            color="#6E563B"
            roughness={0.86}
            bumpMap={barkTex}
            bumpScale={0.065}
            transparent={opacity < 0.99}
            opacity={opacity}
          />
        </mesh>
        <mesh geometry={rootGeomBranch} castShadow receiveShadow>
          <meshStandardMaterial
            color="#7B6144"
            roughness={0.88}
            bumpMap={barkTex}
            bumpScale={0.06}
            transparent={opacity < 0.99}
            opacity={opacity}
          />
        </mesh>
      </group>

      {/* Atmospheric Golden Pollen / Botanical Motes */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          map={glowTex}
          color="#64B5F6"
          size={0.11}
          sizeAttenuation
          transparent
          opacity={0.55 * opacity}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
