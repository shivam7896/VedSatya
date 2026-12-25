'use client';

import React, { useCallback, useState } from 'react';
import dynamic from 'next/dynamic';
import { CartProvider } from '@/context/CartContext';
import { SectionId, useScrollEngine } from '@/hooks/useScrollAnimation';
import { useViewportTier } from '@/hooks/useMediaQuery';
import { SceneLoader } from './SceneLoader';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { SpineScene } from './SpineScene';
import { NerveVisualization } from './NerveVisualization';
import { BotanicalScene } from './BotanicalScene';
import { IngredientShowcase } from './IngredientShowcase';
import { ProductShowcase } from './ProductShowcase';
import { TrustSection } from './TrustSection';
import { FinalCTA } from './FinalCTA';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';

const ExperienceCanvas = dynamic(
  () => import('./ExperienceCanvas').then((m) => m.ExperienceCanvas),
  { ssr: false }
);

function ExperienceInner() {
  const [sceneReady, setSceneReady] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [activeIngredient, setActiveIngredient] = useState(0);
  const { isMobile } = useViewportTier();

  const handleSectionChange = useCallback((section: SectionId, isLight: boolean) => {
    setActiveSection(section);
    setIsLightTheme(isLight);
  }, []);

  useScrollEngine(handleSectionChange);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <SceneLoader ready={sceneReady} />
      <div className="grain-overlay" aria-hidden="true" />

      {/* Persistent Unified WebGL Scrollytelling Canvas */}
      <ExperienceCanvas
        isMobile={isMobile}
        onReady={handleReady}
        onIngredientChange={setActiveIngredient}
      />

      {/* Minimal Adaptive Navigation */}
      <Navbar activeSection={activeSection} isLightTheme={isLightTheme} />

      {/* Main Continuous Scroll Narrative */}
      <main className="relative z-10">
        <Hero />
        <SpineScene />
        <NerveVisualization />
        <BotanicalScene />
        <IngredientShowcase
          activeIndex={activeIngredient}
          onSelectIndex={setActiveIngredient}
        />
        <ProductShowcase />
        <TrustSection />
        <FinalCTA />
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}

export function ScrollytellingExperience() {
  return (
    <CartProvider>
      <ExperienceInner />
    </CartProvider>
  );
}
