'use client';

import React, { useEffect, useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site';
import { scrollState } from '@/hooks/useScrollAnimation';
import { useCart } from '@/context/CartContext';

export function Navbar({
  activeSection,
  isLightTheme,
}: {
  activeSection: string;
  isLightTheme: boolean;
}) {
  const { totalCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollState.scrollTo(href);
  };

  const navBg = !scrolled
    ? 'bg-transparent border-b border-transparent'
    : isLightTheme
      ? 'bg-ivory/80 backdrop-blur-md border-b border-ink-dark/10'
      : 'bg-forest-dark/75 backdrop-blur-md border-b border-ink-primary/10';

  const textTone = isLightTheme && scrolled ? 'text-ink-dark' : 'text-ink-primary';
  const mutedTone =
    isLightTheme && scrolled ? 'text-ink-muted hover:text-ink-dark' : 'text-ink-secondary hover:text-ink-primary';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-500 ease-editorial ${navBg}`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 h-20 flex items-center justify-between">
          {/* VedSatya Dual-Tone Leaf & Mortar Brand Mark */}
          <a
            href="#hero"
            onClick={(e) => handleNav(e, '#hero')}
            className={`flex items-center gap-2.5 group transition-colors duration-500 ${textTone}`}
            aria-label={`${SITE_CONFIG.brand.name} home`}
          >
            <svg width="26" height="24" viewBox="0 0 28 24" fill="none" className="shrink-0">
              <path
                d="M7 15C2 12 1.5 6 5.5 3.5C8.5 5 10 9.5 9.5 14.5"
                fill="#228B3B"
              />
              <path
                d="M11 14C8.5 9.5 10.5 4.5 13 2.5C14.5 5 14 9.5 12.2 14"
                fill="#5BB86F"
              />
              <path
                d="M10.5 13.5H25C25 18.2 21.8 21.5 17.75 21.5C13.7 21.5 10.5 18.2 10.5 13.5Z"
                fill={isLightTheme && scrolled ? '#0B2E63' : '#248CE0'}
              />
              <path
                d="M18.5 13.5L23.5 5.5"
                stroke={isLightTheme && scrolled ? '#0B2E63' : '#7CC4FA'}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
            <span className="editorial-serif text-[21px] font-semibold tracking-tight leading-none">
              <span className={isLightTheme && scrolled ? 'text-herbal' : 'text-[#5DC474]'}>
                {SITE_CONFIG.brand.prefix}
              </span>
              <span className={isLightTheme && scrolled ? 'text-forest' : 'text-ink-primary'}>
                {SITE_CONFIG.brand.suffix}
              </span>
            </span>
          </a>

          {/* Center Editorial Nav */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary navigation">
            {SITE_CONFIG.nav.map((item) => {
              const id = item.href.replace('#', '');
              const isActive =
                activeSection === id ||
                (id === 'sciatica' && activeSection === 'science');
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className={`relative text-[12px] tracking-[0.14em] uppercase transition-colors duration-300 ${
                    isActive ? textTone : mutedTone
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-1.5 h-[1px] bg-gold transition-all duration-500 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <a
              href="#finale"
              onClick={(e) => handleNav(e, '#finale')}
              className={`hidden sm:inline-flex items-center px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] transition-all duration-400 border ${
                isLightTheme && scrolled
                  ? 'border-ink-dark/30 text-ink-dark hover:bg-forest hover:text-ink-primary hover:border-forest'
                  : 'border-gold/55 text-ink-primary hover:bg-gold hover:text-forest-dark'
              }`}
            >
              Shop Now
            </a>

            <button
              onClick={openCart}
              className={`relative p-2 transition-colors ${textTone} hover:text-gold`}
              aria-label={`Open shopping bag (${totalCount} items)`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-gold text-forest-dark text-[10px] font-semibold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className={`lg:hidden p-2 transition-colors ${textTone}`}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 bg-forest-dark/98 backdrop-blur-lg flex flex-col justify-center px-8 pt-20 lg:hidden"
          >
            <nav className="flex flex-col gap-6">
              {SITE_CONFIG.nav.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="editorial-serif text-4xl text-ink-primary hover:text-gold transition-colors border-b border-ink-primary/10 pb-4"
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href="#finale"
                onClick={(e) => handleNav(e, '#finale')}
                className="mt-4 inline-flex justify-center py-4 bg-gold text-forest-dark text-xs uppercase tracking-[0.2em] font-medium"
              >
                Shop Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
