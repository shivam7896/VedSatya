'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FlaskConical, Sprout, MessageSquareQuote } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

const ICONS = [ShieldCheck, FlaskConical, Sprout, MessageSquareQuote];

export function TrustSection() {
  return (
    <section
      id="trust"
      className="relative min-h-[115vh] w-full text-ink-dark flex flex-col justify-center"
    >
      {/* Feathered porcelain-ice backdrop so section dissolves seamlessly into Section 08 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(242,246,250,0.0) 0%, rgba(242,246,250,0.95) 16%, rgba(242,246,250,0.95) 84%, rgba(242,246,250,0.0) 100%)',
        }}
      />
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-10 lg:px-14 py-28 md:py-36">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-forest/15">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-forest mb-5">
              <span className="w-7 h-[1px] bg-gold" />
              <span className="editorial-label">{SITE_CONFIG.trust.eyebrow}</span>
            </div>
            <h2 className="editorial-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] text-forest">
              {SITE_CONFIG.trust.headline}{' '}
              <em className="italic font-light text-herbal">
                {SITE_CONFIG.trust.headlineAccent}
              </em>
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-ink-muted max-w-md font-light">
            {SITE_CONFIG.trust.supporting}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-forest/12 border-b border-forest/15">
          {SITE_CONFIG.trust.credentials.map((cred, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={cred.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className="py-10 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
              >
                <div>
                  <Icon className="w-6 h-6 text-gold mb-6" strokeWidth={1.3} />
                  <p className="editorial-label text-[10px] text-herbal mb-2">
                    {cred.eyebrow}
                  </p>
                  <h3 className="editorial-serif text-[26px] leading-tight text-forest">
                    {cred.title}
                  </h3>
                  <p className="text-[14px] text-ink-muted leading-relaxed mt-3">
                    {cred.detail}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-forest/10 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span className="text-[11px] uppercase tracking-[0.16em] text-forest/75">
                    {cred.status}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean educational & regulatory note */}
        <p className="mt-10 text-[12px] text-ink-muted max-w-3xl leading-relaxed">
          {SITE_CONFIG.product.disclaimer}
        </p>
      </div>
    </section>
  );
}
