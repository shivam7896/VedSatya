'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site';
import { scrollState } from '@/hooks/useScrollAnimation';

/**
 * Section 05 — Scroll-driven individual ingredient showcase synchronized
 * with the live 3D IngredientModel rendered on the left side of the canvas.
 */
export function IngredientShowcase({
  activeIndex,
  onSelectIndex,
}: {
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
}) {
  const ingredient =
    SITE_CONFIG.ingredients[activeIndex] || SITE_CONFIG.ingredients[0];

  const handleSelect = (idx: number) => {
    onSelectIndex(idx);
    scrollState.ingredientFloat = idx;
    const section = document.getElementById('ingredients');
    if (section) {
      const vh = window.innerHeight || 1;
      const top = section.offsetTop;
      const travel = Math.max(0, section.offsetHeight - vh);
      const frac = SITE_CONFIG.ingredients.length > 1 ? idx / (SITE_CONFIG.ingredients.length - 1) : 0;
      scrollState.scrollTo(top + travel * frac);
    }
  };

  return (
    <section
      id="ingredients"
      className="relative min-h-[210vh] w-full text-ink-dark"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(270deg, rgba(242,246,250,0.72) 0%, rgba(242,246,250,0.24) 48%, rgba(242,246,250,0.0) 80%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
        }}
      />

      <div className="sticky top-0 h-screen max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 flex items-center justify-end">
        <div className="w-full max-w-lg lg:max-w-xl pt-[24vh] md:pt-0 relative z-10">
          <div className="flex items-center gap-3 text-forest mb-5">
            <span className="w-7 h-[1px] bg-gold" />
            <span className="editorial-label">05 · Ingredient Stories</span>
          </div>

          {/* Index tabs for direct exploration as well as scroll progression */}
          <div className="flex items-center gap-3 mb-7">
            {SITE_CONFIG.ingredients.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleSelect(idx)}
                className={`px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase transition-all duration-300 border ${
                  idx === activeIndex
                    ? 'bg-forest text-ink-primary border-forest'
                    : 'border-forest/20 text-ink-muted hover:border-forest/50'
                }`}
                aria-label={`View ${item.name}`}
              >
                {item.index}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={ingredient.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="bg-ivory/75 backdrop-blur-sm border border-forest/12 p-7 md:p-9"
            >
              <p className="editorial-label text-gold mb-2">
                Specimen {ingredient.index} · {ingredient.partUsed}
              </p>
              <h2 className="editorial-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] text-forest">
                {ingredient.name}
              </h2>
              <p className="editorial-serif italic text-lg text-herbal mt-1">
                {ingredient.latinName}
              </p>

              <div className="w-14 h-[1px] bg-gold/60 my-5" />

              <p className="text-[14px] md:text-[15px] leading-relaxed text-ink-muted">
                {ingredient.traditionalContext}
              </p>

              <p className="mt-5 text-[11px] leading-relaxed text-forest/75 border-l-2 border-gold/60 pl-3.5">
                {ingredient.referenceNote}
              </p>
            </motion.div>
          </AnimatePresence>

          <p className="mt-5 editorial-label text-[10px] text-ink-muted/80">
            Scroll to cycle botanical specimens · Configurable in src/config/site.ts
          </p>
        </div>
      </div>
    </section>
  );
}
