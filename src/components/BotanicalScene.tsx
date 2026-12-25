'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site';

/**
 * Section 04 — Warm ivory editorial chapter framed by the live 3D botanical environment.
 */
export function BotanicalScene() {
  return (
    <section
      id="ayurveda"
      className="relative min-h-[155vh] w-full flex flex-col justify-center text-ink-dark"
    >
      {/* Feathered porcelain-ice readability veil — zero sharp edges */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(242,246,250,0.46) 0%, rgba(242,246,250,0.0) 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 24%, black 76%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 24%, black 76%, transparent 100%)',
        }}
      />

      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-10 lg:px-14 py-28 md:py-36 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 text-forest mb-6"
          >
            <span className="w-7 h-[1px] bg-gold" />
            <span className="editorial-label">{SITE_CONFIG.ayurveda.eyebrow}</span>
            <span className="w-7 h-[1px] bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-serif text-[clamp(2.6rem,5.4vw,4.9rem)] leading-[1.02] text-forest"
          >
            {SITE_CONFIG.ayurveda.headline}
            <em className="italic font-light text-herbal block mt-1">
              {SITE_CONFIG.ayurveda.headlineAccent}
            </em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="mt-7 text-[16px] md:text-[18px] leading-relaxed text-ink-muted max-w-2xl mx-auto font-light"
          >
            {SITE_CONFIG.ayurveda.supporting}
          </motion.p>
        </div>

        {/* Three calm editorial pillars */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-6xl mx-auto">
          {SITE_CONFIG.ayurveda.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: idx * 0.1 }}
              className="border-t border-forest/20 pt-7 bg-ivory/45 backdrop-blur-[2px] p-6"
            >
              <span className="editorial-serif italic text-2xl text-gold">
                {pillar.num}.
              </span>
              <h3 className="editorial-serif text-2xl md:text-[26px] text-forest mt-3">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
