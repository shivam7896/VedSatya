'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { SITE_CONFIG } from '@/config/site';

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, clearCart } =
    useCart();
  const [submitted, setSubmitted] = useState(false);

  const handleCheckout = () => {
    setSubmitted(true);
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  const handleClose = () => {
    setSubmitted(false);
    closeCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-forest-night/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-ivory text-ink-dark flex flex-col shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
          >
            <div className="px-7 py-6 border-b border-ink-dark/12 flex items-center justify-between">
              <div>
                <p className="editorial-label text-gold">Your Bag</p>
                <h2 className="editorial-serif text-2xl text-forest mt-0.5">
                  Selected Formulation
                </h2>
              </div>
              <button
                onClick={handleClose}
                className="p-2 text-ink-muted hover:text-ink-dark transition-colors"
                aria-label="Close bag"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle2 className="w-10 h-10 text-forest mb-4" strokeWidth={1.3} />
                  <h3 className="editorial-serif text-3xl text-forest">
                    Inquiry Noted
                  </h3>
                  <p className="text-sm text-ink-muted mt-3 leading-relaxed max-w-xs">
                    Live payment and fulfillment will activate once final pricing,
                    inventory, and payment gateway credentials are configured in{' '}
                    <code className="text-xs bg-ivory-soft px-1.5 py-0.5">
                      src/config/site.ts
                    </code>
                    .
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-8 px-6 py-3 bg-forest text-ink-primary text-xs uppercase tracking-[0.2em]"
                  >
                    Return to Experience
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="editorial-serif italic text-2xl text-forest/70">
                    Your bag is currently empty.
                  </p>
                  <p className="text-sm text-ink-muted mt-3 max-w-xs leading-relaxed">
                    Explore the formulation details and add the product when ready.
                  </p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="pb-5 border-b border-ink-dark/12 flex gap-4"
                    >
                      <div className="w-16 h-20 bg-forest-dark flex items-center justify-center shrink-0">
                        <div className="w-9 h-12 rounded-t-md bg-white border-b-4 border-gold flex flex-col items-center justify-center">
                          <span className="text-[7px] font-bold text-forest tracking-tight">S.P.R</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="editorial-serif text-xl text-forest leading-snug">
                            {item.name}
                          </h3>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-ink-muted hover:text-ink-dark p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="text-xs text-ink-muted mt-0.5">{item.packageSize}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-ink-dark/20">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1.5 hover:bg-ivory-soft"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1.5 hover:bg-ivory-soft"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-xs uppercase tracking-[0.14em] text-forest font-medium">
                            {item.price !== null
                              ? `${SITE_CONFIG.product.currency} ${(item.price * item.quantity).toLocaleString()}`
                              : item.priceDisplay}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && !submitted && (
              <div className="px-7 py-6 border-t border-ink-dark/12 bg-ivory-soft/55">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">
                    Subtotal
                  </span>
                  <span className="editorial-serif text-xl text-forest">
                    {subtotal !== null
                      ? `${SITE_CONFIG.product.currency} ${subtotal.toLocaleString()}`
                      : SITE_CONFIG.product.priceDisplay}
                  </span>
                </div>
                <p className="text-[11px] text-ink-muted mb-5 leading-relaxed">
                  {SITE_CONFIG.product.shippingNote}
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-forest text-ink-primary hover:bg-forest-deep transition-colors text-xs uppercase tracking-[0.22em] font-medium"
                >
                  Continue to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
