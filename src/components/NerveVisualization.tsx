'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site';

export function NerveVisualization() {
  return (
    <section
      id="science"
      className="relative min-h-[155vh] w-full flex flex-col justify-center"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(270deg, rgba(6,20,43,0.74) 0%, rgba(6,20,43,0.26) 48%, rgba(6,20,43,0.0) 80%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
        }}
      />

      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-10 lg:px-14 py-28 md:py-36 relative z-10 flex justify-end">
        <div className="max-w-lg lg:max-w-xl w-full pt-[22vh] md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 text-gold mb-6"
          >
            <span className="w-7 h-[1px] bg-gold/70" />
            <span className="editorial-label">{SITE_CONFIG.science.eyebrow}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-serif text-[clamp(2.4rem,4.6vw,4.3rem)] leading-[1.03] text-ink-primary"
          >
            {SITE_CONFIG.science.headline}{' '}
            <em className="italic font-light text-gold-soft block">
              {SITE_CONFIG.science.headlineAccent}
            </em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="mt-6 text-[15px] md:text-[16px] leading-relaxed text-ink-secondary font-light"
          >
            {SITE_CONFIG.science.supporting}
          </motion.p>

          <div className="mt-10 space-y-5">
            {SITE_CONFIG.science.callouts.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className="p-5 bg-forest-dark/65 backdrop-blur-sm border border-gold/25"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="editorial-label text-gold-amber">{item.code}</span>
                  <span className="w-2 h-2 rounded-full bg-gold-amber/80 animate-pulse-soft" />
                </div>
                <h3 className="editorial-serif text-2xl text-ink-primary">
                  {item.title}
                </h3>
                <p className="text-[13px] text-ink-secondary mt-1.5 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-[11px] text-ink-secondary/65 tracking-wide">
            {SITE_CONFIG.science.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}
