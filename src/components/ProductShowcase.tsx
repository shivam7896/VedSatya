'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site';
import { scrollState } from '@/hooks/useScrollAnimation';

const DOSAGE_OPTIONS: {
  id: 'bottle' | 'capsule' | 'oil' | 'powder';
  label: string;
}[] = [
  { id: 'bottle', label: 'Bottle Only' },
  { id: 'capsule', label: 'Capsules' },
  { id: 'oil', label: 'Botanical Oil' },
  { id: 'powder', label: 'Herbal Churna' },
];

export function ProductShowcase() {
  const [selectedForm, setSelectedForm] = useState<'bottle' | 'capsule' | 'oil' | 'powder'>('capsule');

  React.useEffect(() => {
    scrollState.dosagePreview = 'capsule';
  }, []);

  const handleFormSelect = (id: 'bottle' | 'capsule' | 'oil' | 'powder') => {
    setSelectedForm(id);
    scrollState.dosagePreview = id;
  };

  return (
    <section
      id="formula"
      className="relative min-h-[165vh] w-full text-ink-dark flex flex-col justify-center"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(242,246,250,0.78) 0%, rgba(242,246,250,0.32) 50%, rgba(242,246,250,0.0) 80%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
        }}
      />

      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-10 lg:px-14 py-28 md:py-36 relative z-10">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 text-forest mb-5"
          >
            <span className="w-7 h-[1px] bg-gold" />
            <span className="editorial-label">06 · The Product Formula</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-serif text-[clamp(2.4rem,4.6vw,4.3rem)] leading-[1.03] text-forest"
          >
            Thoughtfully Formulated.
            <em className="italic font-light text-herbal block">
              Rooted in Tradition.
            </em>
          </motion.h2>

          {/* Interactive 3D Dosage Form Preview Switcher */}
          <div className="mt-8">
            <p className="editorial-label text-[10px] text-ink-muted mb-3">
              Preview Companion 3D Dosage Form
            </p>
            <div className="flex flex-wrap gap-2">
              {DOSAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleFormSelect(opt.id)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.16em] border transition-all duration-300 ${
                    selectedForm === opt.id
                      ? 'bg-forest text-ink-primary border-forest'
                      : 'border-forest/20 text-forest hover:border-forest/60 bg-ivory/60'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clean editorial formulation specifications */}
          <dl className="mt-10 divide-y divide-forest/15 border-y border-forest/15 bg-ivory/72 backdrop-blur-sm px-6">
            {SITE_CONFIG.product.specs.map((spec) => (
              <div key={spec.label} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <dt className="sm:col-span-4 editorial-label text-[10px] text-gold pt-1">
                  {spec.label}
                </dt>
                <dd className="sm:col-span-8">
                  <p className="text-[14px] text-forest leading-relaxed">
                    {spec.value}
                  </p>
                  {spec.note && (
                    <p className="text-[11px] text-ink-muted mt-0.5">{spec.note}</p>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
