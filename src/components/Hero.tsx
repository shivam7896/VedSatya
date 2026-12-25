'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { scrollState } from '@/hooks/useScrollAnimation';

export function Hero() {
  const goTo = (id: string) => {
    scrollState.scrollTo(id);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[140vh] w-full flex flex-col justify-between"
    >
      {/* Subtle feathered readability veil — zero hard horizontal seams */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 22% 50%, rgba(6,20,43,0.58) 0%, rgba(6,20,43,0.0) 100%)',
        }}
      />

      <div className="sticky top-0 h-screen max-w-[1440px] mx-auto w-full px-6 md:px-10 lg:px-14 flex flex-col justify-between pt-28 pb-10">
        {/* Top subtle chapter indicator */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 text-gold"
        >
          <span className="w-7 h-[1px] bg-gold/70" />
          <span className="editorial-label">{SITE_CONFIG.hero.eyebrow}</span>
        </motion.div>

        {/* Left-anchored editorial typography giving the 3D bottle generous studio space */}
        <div className="max-w-xl lg:max-w-2xl mt-auto mb-auto pt-[28vh] md:pt-0">
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-serif text-[clamp(2.8rem,6.4vw,5.8rem)] leading-[0.98] font-normal text-ink-primary tracking-editorial"
          >
            {SITE_CONFIG.hero.headlineTop}{' '}
            <br />
            <em className="italic font-light text-gold-soft">
              {SITE_CONFIG.hero.headlineAccent}
            </em>
            <br />
            {SITE_CONFIG.hero.headlineBottom}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[15px] md:text-[17px] leading-relaxed text-ink-secondary max-w-md font-light"
          >
            {SITE_CONFIG.hero.supporting}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => goTo('#formula')}
              className="group inline-flex items-center gap-3 px-7 py-3.5 bg-ivory-pure text-forest-dark text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-gold transition-colors duration-400"
            >
              {SITE_CONFIG.hero.primaryCta}
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => goTo('#sciatica')}
              className="inline-flex items-center gap-3 px-7 py-3.5 border border-ink-primary/25 text-ink-primary text-[11px] uppercase tracking-[0.2em] hover:border-gold hover:text-gold transition-colors duration-400"
            >
              {SITE_CONFIG.hero.secondaryCta}
            </button>
          </motion.div>
        </div>

        {/* Minimal bottom scroll indicator */}
        <div className="flex items-end justify-between text-ink-secondary/80">
          <button
            onClick={() => goTo('#sciatica')}
            className="flex items-center gap-3.5 group"
            aria-label="Scroll to Understanding Sciatica"
          >
            <span className="relative block w-[1px] h-10 bg-ink-primary/20 overflow-hidden">
              <span className="absolute inset-x-0 top-0 h-5 bg-gold animate-scroll-line" />
            </span>
            <span className="editorial-label text-[10px] group-hover:text-gold transition-colors">
              Scroll to Begin
            </span>
          </button>

          <div className="hidden md:block text-right">
            <p className="editorial-label text-[10px] text-ink-secondary/60">
              01 / 08 · The Formulation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
