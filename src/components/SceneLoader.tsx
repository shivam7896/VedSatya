'use client';

import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/config/site';

/**
 * Minimal branded forest-green loading veil driven entirely by GPU-composited CSS
 * animations so it stays silky 60fps even while Three.js compiles shaders behind it.
 * Never shows a fake loading percentage.
 */
export function SceneLoader({ ready }: { ready: boolean }) {
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'done'>('loading');

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    let startExitTimer: ReturnType<typeof setTimeout> | null = null;
    let unmountTimer: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    const triggerExit = () => {
      if (cancelled) return;
      // Wait two idle animation frames so WebGL shader compilation finishes BEFORE lifting the veil
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (cancelled) return;
          setPhase('exiting');
          unmountTimer = setTimeout(() => {
            if (!cancelled) setPhase('done');
          }, 900);
        });
      });
    };

    if (ready) {
      // Allow the emblem draw to breathe gracefully before smoothly lifting away
      startExitTimer = setTimeout(triggerExit, 520);
    } else {
      // Safety ceiling so users are never stuck if WebGL takes longer
      startExitTimer = setTimeout(triggerExit, 3200);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (startExitTimer) clearTimeout(startExitTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, [ready]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exiting';

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-forest-dark text-ink-primary transition-opacity duration-[850ms] ease-editorial will-change-[opacity]"
      style={{
        opacity: isExiting ? 0 : 1,
        pointerEvents: isExiting ? 'none' : 'auto',
      }}
      role="status"
      aria-label="Loading experience"
    >
      <div
        className="flex flex-col items-center transition-transform duration-[850ms] ease-editorial will-change-transform"
        style={{
          transform: isExiting ? 'translateY(-14px) scale(0.985)' : 'translateY(0) scale(1)',
        }}
      >
        {/* VedSatya mortar & twin leaf emblem animated on the compositor */}
        <svg
          width="58"
          height="52"
          viewBox="0 0 58 52"
          fill="none"
          className="mb-6 loader-emblem"
        >
          <path
            d="M14 31C5 25 4 13 12 7C18 10 21 19 20 30"
            stroke="#5DC474"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="120"
            className="loader-leaf-path"
          />
          <path
            d="M22 29.5H50C50 39 43.5 45.5 36 45.5C28.5 45.5 22 39 22 29.5Z"
            stroke="#248CE0"
            strokeWidth="1.4"
            strokeDasharray="180"
            className="loader-arch-path"
          />
          <path
            d="M38 29.5L47.5 13"
            stroke="#7CC4FA"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="120"
            className="loader-leaf-path"
          />
        </svg>

        <p className="editorial-serif text-3xl font-semibold tracking-tight mb-2 loader-fade-up">
          <span className="text-[#5DC474]">{SITE_CONFIG.brand.prefix}</span>
          <span className="text-ink-primary">{SITE_CONFIG.brand.suffix}</span>
        </p>
        <p className="editorial-label text-[10px] text-gold-soft/85 tracking-[0.26em] loader-fade-up-delay">
          {SITE_CONFIG.brand.tagline}
        </p>

        {/* Smooth GPU transform-only sweep indicator */}
        <div className="w-36 h-[1px] bg-ink-primary/15 mt-8 overflow-hidden relative">
          <div className="absolute inset-0 bg-gold origin-left loader-sweep-bar" />
        </div>
      </div>
    </div>
  );
}
