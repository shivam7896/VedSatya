'use client';

import { useEffect, useState } from 'react';

export function useViewportTier() {
  const [tier, setTier] = useState<{
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
    reducedMotion: boolean;
  }>({
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    reducedMotion: false,
  });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      setTier({
        isMobile: w < 768,
        isTablet: w >= 768 && w < 1024,
        isDesktop: w >= 1024,
        reducedMotion,
      });
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return tier;
}
