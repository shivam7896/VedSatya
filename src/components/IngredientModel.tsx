'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { createBotanicalLeafGeometry, createTaperedRootGeometry } from '@/lib/botanicals';
import { createLeafVeinTexture, createOrganicBarkTexture } from '@/lib/textures';
import { OptionalGlbModel } from './OptionalGlbModel';

export interface IngredientModelProps {
  specimenType: 'root' | 'pepper' | 'leaf' | 'botanical';
  accentHex?: string;
  modelUrl?: string | null;
}

const PEPPERCORN_OFFSETS: [number, number, number, number][] = [
  [0, 0, 0, 0.22],
  [0.34, 0.12, 0.14, 0.18],
  [-0.32, 0.18, -0.12, 0.17],
  [0.24, -0.26, -0.16, 0.19],
  [-0.28, -0.24, 0.18, 0.16],
  [0.08, 0.36, 0.04, 0.15],
  [-0.12, -0.42, -0.08, 0.16],
  [0.48, -0.12, 0.02, 0.14],
  [-0.48, -0.04, 0.06, 0.15],
  [0.06, 0.08, 0.38, 0.16],
  [-0.08, 0.04, -0.36, 0.17],
  [0.36, 0.34, -0.14, 0.13],
  [-0.34, -0.42, -0.18, 0.14],
];

/**
 * Reusable 3D botanical specimen viewer featuring sculpted Nagabala root,
 * Kali Mirch (black peppercorn) cluster, fresh medicinal leaf sprig, and
 * porcelain botanical dish.
 */
export function IngredientModel({
  specimenType,
  accentHex = '#1F7D34',
  modelUrl = null,
}: IngredientModelProps) {
  const spinRef = useRef<THREE.Group>(null);
  const veinTex = useMemo(() => createLeafVeinTexture(), []);
  const barkTex = useMemo(() => createOrganicBarkTexture(), []);

  const geoms = useMemo(() => {
    const leaf = createBotanicalLeafGeometry(1.9, 0.72, 0.34, 0.12);
    const rootMain = createTaperedRootGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.9, -0.75, 0.1),
        new THREE.Vector3(-0.35, -0.25, -0.1),
        new THREE.Vector3(0.25, 0.25, 0.12),
        new THREE.Vector3(0.85, 0.85, -0.05),
      ]),
      0.24,
      0.065,
      36,
      14,
      0.13
    );
    const rootSub1 = createTaperedRootGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.15, -0.05, 0),
        new THREE.Vector3(0.32, -0.45, 0.24),
        new THREE.Vector3(0.72, -0.78, 0.1),
      ]),
      0.15,
      0.03,
      24,
      10,
      0.14
    );
    const rootSub2 = createTaperedRootGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.15, 0.18, 0.08),
        new THREE.Vector3(-0.38, 0.56, 0.28),
        new THREE.Vector3(-0.76, 0.86, 0.12),
      ]),
      0.13,
      0.025,
      24,
      10,
      0.12
    );
    return { leaf, rootMain, rootSub1, rootSub2 };
  }, []);

  useEffect(() => {
    return () => {
      veinTex.dispose();
      barkTex.dispose();
      geoms.leaf.dispose();
      geoms.rootMain.dispose();
      geoms.rootSub1.dispose();
      geoms.rootSub2.dispose();
    };
  }, [veinTex, barkTex, geoms]);

  useFrame((state) => {
    if (!spinRef.current) return;
    const t = state.clock.elapsedTime;
    spinRef.current.rotation.y = t * 0.34;
    spinRef.current.position.y = Math.sin(t * 0.85) * 0.08;
  });

  const procedural = (
    <group ref={spinRef} scale={1.15}>
      {/* 01 — Nagabala Golden-Tan Medicinal Root */}
      {specimenType === 'root' && (
        <group rotation={[0.12, 0.4, 0.15]}>
          <mesh geometry={geoms.rootMain}>
            <meshStandardMaterial
              color="#B98A4E"
              roughness={0.82}
              bumpMap={barkTex}
              bumpScale={0.075}
            />
          </mesh>
          <mesh geometry={geoms.rootSub1}>
            <meshStandardMaterial
              color="#C89B5E"
              roughness={0.84}
              bumpMap={barkTex}
              bumpScale={0.065}
            />
          </mesh>
          <mesh geometry={geoms.rootSub2}>
            <meshStandardMaterial
              color="#A67942"
              roughness={0.82}
              bumpMap={barkTex}
              bumpScale={0.065}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.98, 0]}>
            <ringGeometry args={[0.85, 0.865, 64]} />
            <meshBasicMaterial color={accentHex} transparent opacity={0.48} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}

      {/* 02 — Kali Mirch (Black Peppercorn Cluster) */}
      {specimenType === 'pepper' && (
        <group rotation={[0.2, 0, 0.12]}>
          {PEPPERCORN_OFFSETS.map(([x, y, z, r], idx) => (
            <mesh key={idx} position={[x, y, z]}>
              <icosahedronGeometry args={[r, 2]} />
              <meshStandardMaterial
                color={idx % 3 === 0 ? '#1C1B19' : idx % 2 === 0 ? '#2A2622' : '#141516'}
                roughness={0.78}
                metalness={0.08}
                bumpMap={barkTex}
                bumpScale={0.05}
              />
            </mesh>
          ))}
          {/* Subtle leaf green halo beneath cluster matching VedSatya identity */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.78, 0]}>
            <ringGeometry args={[0.82, 0.84, 64]} />
            <meshBasicMaterial color="#1F7D34" transparent opacity={0.48} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}

      {/* 03 — Leaf Sprig */}
      {specimenType === 'leaf' && (
        <group rotation={[0.2, 0, 0]}>
          <mesh position={[0, -0.25, 0]} rotation={[0.08, 0, 0.06]}>
            <cylinderGeometry args={[0.032, 0.048, 1.55, 12]} />
            <meshStandardMaterial color="#1F6A2E" roughness={0.62} />
          </mesh>
          <mesh
            geometry={geoms.leaf}
            position={[0.05, 0.15, 0]}
            rotation={[0.22, 0.35, -0.35]}
            scale={0.92}
          >
            <meshStandardMaterial
              color="#228B3B"
              roughness={0.42}
              bumpMap={veinTex}
              bumpScale={0.05}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh
            geometry={geoms.leaf}
            position={[-0.08, -0.05, 0.06]}
            rotation={[0.38, -0.45, 0.52]}
            scale={0.78}
          >
            <meshStandardMaterial
              color="#399E50"
              roughness={0.44}
              bumpMap={veinTex}
              bumpScale={0.05}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh
            geometry={geoms.leaf}
            position={[0.02, 0.52, -0.06]}
            rotation={[-0.18, 0.12, 0.08]}
            scale={0.65}
          >
            <meshStandardMaterial
              color="#5DB370"
              roughness={0.42}
              bumpMap={veinTex}
              bumpScale={0.045}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}

      {/* 04 — Clinical Porcelain Botanical Specimen Dish */}
      {specimenType === 'botanical' && (
        <group>
          <mesh position={[0, -0.46, 0]}>
            <cylinderGeometry args={[0.72, 0.44, 0.34, 48]} />
            <meshStandardMaterial color="#E6EEF6" roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.27, 0]} scale={[1, 0.38, 1]}>
            <sphereGeometry args={[0.58, 32, 24]} />
            <meshStandardMaterial color="#2D7E42" roughness={0.85} />
          </mesh>
          {[0, 1, 2, 3, 4].map((idx) => {
            const angle = (idx / 5) * Math.PI * 2;
            return (
              <mesh
                key={idx}
                position={[
                  Math.cos(angle) * 0.32,
                  0.22 + (idx % 2) * 0.14,
                  Math.sin(angle) * 0.32,
                ]}
                rotation={[0.45, angle, 0.35]}
              >
                <capsuleGeometry args={[0.12, 0.28, 12, 20]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#0B3A82' : '#228B3B'}
                  roughness={0.35}
                />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );

  return <OptionalGlbModel url={modelUrl} fallback={procedural} />;
}
