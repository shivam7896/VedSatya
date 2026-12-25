'use client';

import React, { Suspense } from 'react';
import { useGLTF } from '@react-three/drei';

class ModelErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function LoadedGlb({ url, scale = 1 }: { url: string; scale?: number }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={scale} />;
}

/**
 * Safely attempts to load a replaceable Draco/Meshopt GLB asset.
 * When `url` is null/empty or fails to load, gracefully renders the procedural 3D fallback.
 */
export function OptionalGlbModel({
  url,
  scale = 1,
  fallback,
}: {
  url?: string | null;
  scale?: number;
  fallback: React.ReactNode;
}) {
  if (!url) return <>{fallback}</>;
  return (
    <ModelErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LoadedGlb url={url} scale={scale} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
