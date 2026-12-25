'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  createBrushedMetalTexture,
  createProductLabelTexture,
} from '@/lib/textures';
import { ASSET_PATHS } from '@/config/assets';
import { OptionalGlbModel } from './OptionalGlbModel';

export interface ProductModelProps {
  /** Override GLB path; defaults to ASSET_PATHS.models.productBottle */
  modelUrl?: string | null;
  /** Optional dosage form preview companion (Section 06) */
  dosagePreview?: 'bottle' | 'capsule' | 'oil' | 'powder';
  /** Show subtle floating sapphire/ice halo ring */
  showAuraRing?: boolean;
  /** Base scale multiplier */
  scale?: number;
}

/**
 * Procedural 3D replica of the actual VedSatya S.P.R Capsule bottle:
 * wide cylindrical matte-white HDPE supplement container, rounded clinical shoulder,
 * white vertical-ribbed screw cap, glossy crisp wrap label featuring VedSatya green/blue
 * branding, bold "S.P.R", sciatic silhouette, and "30 Veg Capsules" blue wave banner.
 */
export function ProductModel({
  modelUrl = ASSET_PATHS.models.productBottle,
  dosagePreview = 'bottle',
  showAuraRing = true,
  scale = 1,
}: ProductModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const labelMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const labelTexture = useMemo(() => createProductLabelTexture(), []);
  const ribTexture = useMemo(() => createBrushedMetalTexture(), []);

  // Optional external label texture override if configured in ASSET_PATHS
  useEffect(() => {
    const extUrl = ASSET_PATHS.textures.productLabel;
    if (!extUrl) return;
    const loader = new THREE.TextureLoader();
    let active = true;
    loader.load(extUrl, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      if (labelMatRef.current) {
        labelMatRef.current.map = tex;
        labelMatRef.current.needsUpdate = true;
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Authentic wide matte-white HDPE supplement bottle profile matching the poster
  const bottleGeom = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.04),    // Flat base with slight center recess
      new THREE.Vector2(0.76, 0.02),
      new THREE.Vector2(0.86, 0.0),    // Grounded outer rim
      new THREE.Vector2(0.92, 0.08),   // Rounded HDPE base heel
      new THREE.Vector2(0.94, 0.24),
      new THREE.Vector2(0.94, 1.88),   // Wide straight label wall
      new THREE.Vector2(0.92, 2.04),   // Soft shoulder curve
      new THREE.Vector2(0.84, 2.22),
      new THREE.Vector2(0.70, 2.34),   // Neck collar step
      new THREE.Vector2(0.68, 2.48),
      new THREE.Vector2(0.66, 2.52),
    ];
    const geom = new THREE.LatheGeometry(pts, 64);
    geom.computeVertexNormals();
    geom.center();
    return geom;
  }, []);

  useEffect(() => {
    return () => {
      bottleGeom.dispose();
      labelTexture.dispose();
      ribTexture.dispose();
    };
  }, [bottleGeom, labelTexture, ribTexture]);

  const companionRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (companionRef.current) {
      companionRef.current.rotation.y = state.clock.elapsedTime * 0.35;
      companionRef.current.position.y =
        -0.78 + Math.sin(state.clock.elapsedTime * 1.4) * 0.05;
    }
  });

  const proceduralBottle = (
    <group ref={groupRef} scale={scale}>
      {/* Matte-White Clinical HDPE Bottle Body */}
      <mesh geometry={bottleGeom}>
        <meshPhysicalMaterial
          color="#F5F8FC"
          roughness={0.34}
          metalness={0.02}
          clearcoat={0.35}
          clearcoatRoughness={0.32}
          envMapIntensity={1.15}
        />
      </mesh>

      {/* Crisp Wrapped S.P.R Capsule Label — rotated PI so u=0.5 front artwork faces +Z camera */}
      <mesh position={[0, -0.22, 0]} rotation={[0, Math.PI, 0]}>
        <cylinderGeometry args={[0.946, 0.946, 1.48, 64, 1, true]} />
        <meshStandardMaterial
          ref={labelMatRef}
          map={labelTexture}
          roughness={0.32}
          metalness={0.04}
          envMapIntensity={0.68}
        />
      </mesh>

      {/* Subtle Sapphire & Leaf-Green Label Collar Hairlines */}
      <mesh position={[0, 0.525, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.946, 0.007, 10, 72]} />
        <meshStandardMaterial color="#1F7D34" metalness={0.3} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.946, 0.007, 10, 72]} />
        <meshStandardMaterial color="#0A2F6E" metalness={0.3} roughness={0.35} />
      </mesh>

      {/* Tamper-Evident Subtle Neck Ring */}
      <mesh position={[0, 1.18, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.08, 48]} />
        <meshStandardMaterial color="#E6EEF7" roughness={0.4} metalness={0.02} />
      </mesh>

      {/* Wide White Vertical-Ribbed HDPE Screw Cap */}
      <mesh position={[0, 1.48, 0]}>
        <cylinderGeometry args={[0.73, 0.73, 0.52, 64]} />
        <meshStandardMaterial
          color="#F7FAFE"
          roughness={0.4}
          metalness={0.02}
          bumpMap={ribTexture}
          bumpScale={0.032}
          roughnessMap={ribTexture}
          envMapIntensity={0.95}
        />
      </mesh>

      {/* Cap Top Rounded Chamfer */}
      <mesh position={[0, 1.755, 0]}>
        <cylinderGeometry args={[0.68, 0.73, 0.045, 56]} />
        <meshStandardMaterial color="#F2F6FB" roughness={0.36} metalness={0.02} />
      </mesh>

      {/* Subtle Cool Sapphire Halo Ring beneath Bottle */}
      {showAuraRing && (
        <mesh position={[0, -1.58, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.22, 1.242, 96]} />
          <meshBasicMaterial
            color="#248CE0"
            transparent
            opacity={0.32}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Companion 3D Dosage-Form Visualization (Section 06) */}
      {dosagePreview !== 'bottle' && (
        <group ref={companionRef} position={[1.55, -0.78, 0.25]}>
          {dosagePreview === 'capsule' && (
            <>
              {[0, 1, 2].map((idx) => (
                <group
                  key={idx}
                  position={[
                    Math.cos(idx * 2.1) * 0.3,
                    (idx - 1) * 0.24,
                    Math.sin(idx * 2.1) * 0.22,
                  ]}
                  rotation={[0.4 + idx * 0.5, idx * 0.8, 0.7]}
                >
                  {/* VedSatya Navy Half */}
                  <mesh position={[0, 0.095, 0]}>
                    <capsuleGeometry args={[0.1, 0.17, 12, 24]} />
                    <meshPhysicalMaterial
                      color="#0B3B84"
                      roughness={0.18}
                      clearcoat={0.95}
                    />
                  </mesh>
                  {/* Crisp White / Botanical Green Half */}
                  <mesh position={[0, -0.095, 0]}>
                    <capsuleGeometry args={[0.096, 0.15, 12, 24]} />
                    <meshPhysicalMaterial
                      color={idx === 1 ? '#228B3B' : '#F4F8FC'}
                      roughness={0.2}
                      clearcoat={0.9}
                    />
                  </mesh>
                </group>
              ))}
            </>
          )}

          {dosagePreview === 'oil' && (
            <>
              <mesh position={[0, 0.05, 0]}>
                <sphereGeometry args={[0.24, 32, 32]} />
                <meshPhysicalMaterial
                  color="#248CE0"
                  emissive="#0A3A70"
                  emissiveIntensity={0.3}
                  roughness={0.05}
                  metalness={0.12}
                  clearcoat={1}
                  transparent
                  opacity={0.9}
                />
              </mesh>
              <mesh position={[0.28, -0.22, 0.12]}>
                <sphereGeometry args={[0.13, 24, 24]} />
                <meshPhysicalMaterial
                  color="#5CB3F5"
                  emissive="#0A3A70"
                  emissiveIntensity={0.25}
                  roughness={0.05}
                  clearcoat={1}
                  transparent
                  opacity={0.9}
                />
              </mesh>
            </>
          )}

          {dosagePreview === 'powder' && (
            <group>
              <mesh position={[0, -0.18, 0]}>
                <cylinderGeometry args={[0.42, 0.28, 0.14, 48]} />
                <meshStandardMaterial color="#E6EEF6" roughness={0.6} />
              </mesh>
              <mesh position={[0, -0.08, 0]} scale={[1, 0.42, 1]}>
                <sphereGeometry args={[0.32, 32, 24]} />
                <meshStandardMaterial color="#8E7952" roughness={0.95} />
              </mesh>
            </group>
          )}
        </group>
      )}
    </group>
  );

  return <OptionalGlbModel url={modelUrl} scale={scale} fallback={proceduralBottle} />;
}
