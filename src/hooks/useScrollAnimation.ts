'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type SectionId =
  | 'hero'
  | 'sciatica'
  | 'science'
  | 'ayurveda'
  | 'ingredients'
  | 'formula'
  | 'trust'
  | 'finale';

export interface ScrollState {
  progress: number;
  velocity: number;
  activeSection: SectionId;
  /** 0 = dark forest, 1 = warm ivory */
  lightFactor: number;
  /** Continuous 0 -> 1 progress inside each section */
  sections: Record<SectionId, number>;
  /** 0 -> 1 strictly non-overlapping S-curve visibility weight */
  weights: Record<SectionId, number>;
  /** Active ingredient continuous value 0 -> count-1 */
  ingredientFloat: number;
  /** Selected dosage form preview in Section 06 */
  dosagePreview: 'bottle' | 'capsule' | 'oil' | 'powder';
  /** Pointer normalized coordinates (-1..1) for subtle studio parallax */
  pointerX: number;
  pointerY: number;
  /** Scroll trigger to force smooth jump */
  scrollTo: (target: string | number) => void;
}

export const scrollState: ScrollState = {
  progress: 0,
  velocity: 0,
  activeSection: 'hero',
  lightFactor: 0,
  sections: {
    hero: 0,
    sciatica: 0,
    science: 0,
    ayurveda: 0,
    ingredients: 0,
    formula: 0,
    trust: 0,
    finale: 0,
  },
  weights: {
    hero: 1,
    sciatica: 0,
    science: 0,
    ayurveda: 0,
    ingredients: 0,
    formula: 0,
    trust: 0,
    finale: 0,
  },
  ingredientFloat: 0,
  dosagePreview: 'capsule',
  pointerX: 0,
  pointerY: 0,
  scrollTo: () => {},
};

const SECTION_IDS: SectionId[] = [
  'hero',
  'sciatica',
  'science',
  'ayurveda',
  'ingredients',
  'formula',
  'trust',
  'finale',
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/**
 * Synchronizes Lenis smooth scrolling with GSAP ScrollTrigger and updates
 * the zero-rerender `scrollState` ref store on every frame.
 */
export function useScrollEngine(
  onSectionChange?: (section: SectionId, isLight: boolean) => void
) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0.1 : 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !prefersReduced,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.1,
    });

    scrollState.scrollTo = (target: string | number) => {
      lenis.scrollTo(target, {
        duration: prefersReduced ? 0.1 : 1.25,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    };

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    let lastSection: SectionId = 'hero';
    let lastIsLight = false;

    // Cache section layout offsets so scroll frames perform ZERO DOM layout reads
    let vh = window.innerHeight || 1;
    let maxScroll = 1;
    const layoutCache: Record<SectionId, { top: number; height: number }> = {
      hero: { top: 0, height: 1 },
      sciatica: { top: 0, height: 1 },
      science: { top: 0, height: 1 },
      ayurveda: { top: 0, height: 1 },
      ingredients: { top: 0, height: 1 },
      formula: { top: 0, height: 1 },
      trust: { top: 0, height: 1 },
      finale: { top: 0, height: 1 },
    };

    const measureLayout = () => {
      vh = window.innerHeight || 1;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        layoutCache[id] = { top: el.offsetTop, height: el.offsetHeight };
      }
    };

    const computeMetrics = () => {
      const scrollY = window.scrollY;
      scrollState.progress = clamp01(scrollY / maxScroll);

      const centerY = vh * 0.5;
      let bestId: SectionId = 'hero';
      let bestOverlap = -1;

      for (const id of SECTION_IDS) {
        const cached = layoutCache[id];
        const rectTop = cached.top - scrollY;
        const rectBottom = rectTop + cached.height;
        const totalTravel = Math.max(1, cached.height - vh * 0.18);
        const p = clamp01((vh * 0.5 - rectTop) / totalTravel);
        scrollState.sections[id] = p;

        // Balanced, zero-collision S-curve envelopes (~0.48*vh travel per fade)
        const distFromTop = centerY - rectTop;
        const distFromBottom = rectBottom - centerY;

        const enter =
          id === 'hero'
            ? 1
            : smootherstep(vh * 0.02, vh * 0.5, distFromTop);
        const exit =
          id === 'finale'
            ? 1
            : smootherstep(vh * 0.02, vh * 0.5, distFromBottom);

        scrollState.weights[id] = clamp01(enter * exit);

        const overlap = Math.max(0, Math.min(rectBottom, vh) - Math.max(rectTop, 0));
        const coversCenter = rectTop <= centerY && rectBottom >= centerY;
        const score = coversCenter ? overlap + vh : overlap;
        if (score > bestOverlap) {
          bestOverlap = score;
          bestId = id;
        }
      }

      scrollState.ingredientFloat = scrollState.sections.ingredients * 3.0;

      // Multi-stop light-theme transition: dark -> warm ivory -> dark
      const ayuTop = layoutCache.ayurveda.top - scrollY;
      const finTop = layoutCache.finale.top - scrollY;
      let light = smootherstep(vh * 0.72, vh * 0.08, ayuTop);
      const backToDark = smootherstep(vh * 0.78, vh * 0.12, finTop);
      light = light * (1 - backToDark);
      scrollState.lightFactor = clamp01(light);

      const isLight = light > 0.5;
      scrollState.activeSection = bestId;

      if (bestId !== lastSection || isLight !== lastIsLight) {
        lastSection = bestId;
        lastIsLight = isLight;
        onSectionChange?.(bestId, isLight);
      }
    };

    measureLayout();
    computeMetrics();

    const masterTrigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        scrollState.velocity = self.getVelocity();
        computeMetrics();
      },
    });

    const onPointerMove = (e: PointerEvent) => {
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onResize = () => {
      measureLayout();
      computeMetrics();
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      masterTrigger.kill();
      gsap.ticker.remove(tickerCb);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
    };
  }, [onSectionChange]);
}
