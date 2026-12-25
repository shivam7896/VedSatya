'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { useCart } from '@/context/CartContext';
import { scrollState } from '@/hooks/useScrollAnimation';

export function FinalCTA() {
  const { addPrimaryProduct } = useCart();

  return (
    <section
      id="finale"
      className="relative min-h-[125vh] w-full text-ink-primary flex flex-col justify-center"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,20,43,0.78) 0%, rgba(6,20,43,0.32) 50%, rgba(6,20,43,0.0) 80%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 88%, black 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 88%, black 100%)',
        }}
      />

      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-10 lg:px-14 py-28 md:py-36 relative z-10">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 text-gold mb-6"
          >
            <span className="w-7 h-[1px] bg-gold/70" />
            <span className="editorial-label">{SITE_CONFIG.finale.eyebrow}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-serif text-[clamp(2.5rem,5vw,4.6rem)] leading-[1.02] text-ink-primary"
          >
            {SITE_CONFIG.finale.headline}{' '}
            <em className="italic font-light text-gold-soft block">
              {SITE_CONFIG.finale.headlineAccent}
            </em>
            {SITE_CONFIG.finale.headlineEnd}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="mt-6 text-[15px] md:text-[17px] leading-relaxed text-ink-secondary font-light"
          >
            {SITE_CONFIG.finale.supporting}
          </motion.p>

          {/* Conversion summary block */}
          <div className="mt-10 p-7 bg-forest-dark/78 backdrop-blur-md border border-gold/30">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-ink-primary/12">
              <div>
                <p className="editorial-label text-[10px] text-gold mb-1.5">
                  {SITE_CONFIG.product.category}
                </p>
                <h3 className="editorial-serif text-3xl text-ink-primary">
                  {SITE_CONFIG.product.name}
                </h3>
                <p className="text-[12px] text-ink-secondary mt-1">
                  {SITE_CONFIG.product.packageSize}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="editorial-serif text-2xl text-gold-soft">
                  {SITE_CONFIG.product.price !== null
                    ? `${SITE_CONFIG.product.currency} ${SITE_CONFIG.product.price.toLocaleString()}`
                    : SITE_CONFIG.product.priceDisplay}
                </p>
              </div>
            </div>

            <p className="text-[13px] text-ink-secondary leading-relaxed mt-5">
              {SITE_CONFIG.product.directions}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
              <button
                onClick={() => addPrimaryProduct(1)}
                className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-gold text-forest-dark hover:bg-gold-soft transition-colors text-[11px] uppercase tracking-[0.2em] font-semibold"
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
                Add to Cart
              </button>
              <button
                onClick={() => addPrimaryProduct(1)}
                className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-ivory-pure text-forest-dark hover:bg-ivory transition-colors text-[11px] uppercase tracking-[0.2em] font-semibold"
              >
                Buy Now
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between text-[11px] text-ink-secondary/75">
              <button
                onClick={() => scrollState.scrollTo('#formula')}
                className="underline underline-offset-4 hover:text-gold transition-colors"
              >
                {SITE_CONFIG.finale.secondaryCta}
              </button>
              <span className="truncate ml-4">{SITE_CONFIG.product.shippingNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
