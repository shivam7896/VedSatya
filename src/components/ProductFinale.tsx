'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { createBotanicalLeafGeometry } from '@/lib/botanicals';
import { createLeafVeinTexture } from '@/lib/textures';
import { ProductModel } from './ProductModel';

/**
 * Final Hero Product Showcase 3D composition.
 * Reuses the exact same `ProductModel` surrounded by a refined orbital
 * botanical ring and warm studio rim lighting.
 */
export function ProductFinale() {
  const ringRef = useRef<THREE.Group>(null);
  const veinTex = useMemo(() => createLeafVeinTexture(), []);
  const leafGeom = useMemo(() => createBotanicalLeafGeometry(1.1, 0.38, 0.22, 0.08), []);

  useEffect(() => {
    return () => {
      veinTex.dispose();
      leafGeom.dispose();
    };
  }, [veinTex, leafGeom]);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.y = state.clock.elapsedTime * 0.16;
    }
  });

  return (
    <group>
      <ProductModel showAuraRing={true} scale={1.06} />
      <group ref={ringRef} position={[0, -0.55, 0]}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              geometry={leafGeom}
              position={[Math.cos(angle) * 1.95, Math.sin(i * 1.9) * 0.45, Math.sin(angle) * 1.95]}
              rotation={[0.45, -angle + Math.PI / 2, 0.28]}
              scale={0.72}
            >
              <meshStandardMaterial
                color={i % 2 === 0 ? '#228B3B' : '#3DA354'}
                roughness={0.48}
                bumpMap={veinTex}
                bumpScale={0.04}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        })}
        {/* Fine sapphire orbital meridian */}
        <mesh rotation={[Math.PI / 2.25, 0.2, 0]}>
          <ringGeometry args={[1.92, 1.936, 96]} />
          <meshBasicMaterial
            color="#248CE0"
            transparent
            opacity={0.38}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
