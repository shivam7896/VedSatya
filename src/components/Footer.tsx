'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { scrollState } from '@/hooks/useScrollAnimation';

type PolicyKey = 'privacy' | 'terms' | 'shipping' | null;

const POLICY_COPY: Record<Exclude<PolicyKey, null>, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Replace this placeholder with your legal privacy policy detailing data collection, cookies, analytics, and customer contact rights before public launch.',
  },
  terms: {
    title: 'Terms & Conditions',
    body: 'Replace this placeholder with your registered entity terms of service, product disclaimers, intellectual property notice, and governing jurisdiction.',
  },
  shipping: {
    title: 'Shipping & Returns',
    body: SITE_CONFIG.product.shippingNote,
  },
};

export function Footer() {
  const [policy, setPolicy] = useState<PolicyKey>(null);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollState.scrollTo(href);
  };

  return (
    <footer className="relative z-10 bg-forest-night text-ink-primary border-t border-ink-primary/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-ink-primary/10">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-ink-primary mb-5">
              <svg width="26" height="24" viewBox="0 0 28 24" fill="none">
                <path d="M7 15C2 12 1.5 6 5.5 3.5C8.5 5 10 9.5 9.5 14.5" fill="#228B3B" />
                <path d="M11 14C8.5 9.5 10.5 4.5 13 2.5C14.5 5 14 9.5 12.2 14" fill="#5BB86F" />
                <path
                  d="M10.5 13.5H25C25 18.2 21.8 21.5 17.75 21.5C13.7 21.5 10.5 18.2 10.5 13.5Z"
                  fill="#248CE0"
                />
                <path
                  d="M18.5 13.5L23.5 5.5"
                  stroke="#7CC4FA"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
              <span className="editorial-serif text-[22px] font-semibold tracking-tight leading-none">
                <span className="text-[#5DC474]">{SITE_CONFIG.brand.prefix}</span>
                <span className="text-ink-primary">{SITE_CONFIG.brand.suffix}</span>
              </span>
            </div>
            <p className="text-[14px] text-ink-secondary leading-relaxed max-w-sm font-light">
              {SITE_CONFIG.brand.shortDescription}
            </p>
            <p className="text-[11px] text-ink-secondary/60 mt-5 max-w-sm leading-relaxed">
              {SITE_CONFIG.product.licenseInfo}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="editorial-label text-[10px] text-gold mb-4">Navigation</p>
            <ul className="space-y-3 text-[13px] text-ink-secondary">
              {SITE_CONFIG.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    className="hover:text-ink-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="md:col-span-2">
            <p className="editorial-label text-[10px] text-gold mb-4">Legal</p>
            <ul className="space-y-3 text-[13px] text-ink-secondary">
              <li>
                <button
                  onClick={() => setPolicy('privacy')}
                  className="hover:text-ink-primary transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setPolicy('terms')}
                  className="hover:text-ink-primary transition-colors"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => setPolicy('shipping')}
                  className="hover:text-ink-primary transition-colors"
                >
                  Shipping &amp; Returns
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="editorial-label text-[10px] text-gold mb-4">Contact</p>
            <ul className="space-y-2.5 text-[13px] text-ink-secondary">
              <li>{SITE_CONFIG.brand.email}</li>
              <li>{SITE_CONFIG.brand.phone}</li>
              <li className="text-ink-secondary/70">{SITE_CONFIG.brand.location}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-ink-secondary/60">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brand.name}. All rights reserved.</p>
          <p className="max-w-md sm:text-right">
            Educational overview only — not a substitute for professional medical diagnosis or care.
          </p>
        </div>
      </div>

      {/* Policy Modal */}
      <AnimatePresence>
        {policy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPolicy(null)}
              className="absolute inset-0 bg-forest-night/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="relative z-10 max-w-lg w-full bg-ivory text-ink-dark p-8 border border-gold/40"
              role="dialog"
              aria-modal="true"
            >
              <button
                onClick={() => setPolicy(null)}
                className="absolute top-5 right-5 text-ink-muted hover:text-ink-dark"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <p className="editorial-label text-gold mb-2">Documentation</p>
              <h3 className="editorial-serif text-3xl text-forest mb-4">
                {POLICY_COPY[policy].title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {POLICY_COPY[policy].body}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
