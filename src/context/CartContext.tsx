'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { SITE_CONFIG } from '@/config/site';

export interface CartItem {
  id: string;
  name: string;
  packageSize: string;
  price: number | null;
  priceDisplay: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number | null;
  openCart: () => void;
  closeCart: () => void;
  addPrimaryProduct: (qty?: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addPrimaryProduct = useCallback((qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === SITE_CONFIG.product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          id: SITE_CONFIG.product.id,
          name: SITE_CONFIG.product.name,
          packageSize: SITE_CONFIG.product.packageSize,
          price: SITE_CONFIG.product.price,
          priceDisplay: SITE_CONFIG.product.priceDisplay,
          quantity: qty,
        },
      ];
    });
    setIsOpen(true);
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const allPriced = items.length > 0 && items.every((i) => i.price !== null);
  const subtotal = allPriced
    ? items.reduce((sum, i) => sum + (i.price ?? 0) * i.quantity, 0)
    : null;

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        totalCount,
        subtotal,
        openCart,
        closeCart,
        addPrimaryProduct,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
