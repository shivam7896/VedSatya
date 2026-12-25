'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site';

export function SpineScene() {
  return (
    <section
      id="sciatica"
      className="relative min-h-[180vh] w-full flex flex-col justify-center"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,20,43,0.72) 0%, rgba(6,20,43,0.24) 48%, rgba(6,20,43,0.0) 80%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
        }}
      />

      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-10 lg:px-14 py-28 md:py-36 relative z-10">
        <div className="max-w-lg lg:max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 text-gold mb-6"
          >
            <span className="w-7 h-[1px] bg-gold/70" />
            <span className="editorial-label">{SITE_CONFIG.sciatica.eyebrow}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-serif text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[1.02] text-ink-primary"
          >
            {SITE_CONFIG.sciatica.headline}{' '}
            <em className="italic font-light text-gold-soft block">
              {SITE_CONFIG.sciatica.headlineAccent}
            </em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[15px] md:text-[16px] leading-relaxed text-ink-secondary font-light"
          >
            {SITE_CONFIG.sciatica.supporting}
          </motion.p>

          {/* Animated editorial symptom labels */}
          <div className="mt-10 divide-y divide-ink-primary/12 border-y border-ink-primary/12">
            {SITE_CONFIG.sciatica.symptoms.map((symptom, idx) => (
              <motion.div
                key={symptom.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-4 flex items-start gap-5"
              >
                <span className="text-[11px] tracking-[0.18em] text-gold-amber font-medium pt-1">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="editorial-serif text-xl text-ink-primary">
                    {symptom.title}
                  </h3>
                  <p className="text-[13px] text-ink-secondary/85 mt-1 leading-relaxed">
                    {symptom.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Transparent medical nuance caveat */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-7 text-[12px] leading-relaxed text-ink-secondary/75 border-l border-gold/55 pl-4"
          >
            {SITE_CONFIG.sciatica.caveat}
          </motion.p>

          <p className="mt-6 editorial-label text-[10px] text-gold/70">
            Interactive 3D anatomical view · Sciatic nerve illuminated in warm amber
          </p>
        </div>
      </div>
    </section>
  );
}
