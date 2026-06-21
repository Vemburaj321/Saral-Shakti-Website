"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ProductSlug } from "@/lib/products";

export type CartItem = {
  slug: ProductSlug;
  name: string;
  packSize: string;
  quantity: number;
  price: number;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  updateQuantity: (slug: ProductSlug, packSize: string, quantity: number) => void;
  removeItem: (slug: ProductSlug, packSize: string) => void;
  subtotal: number;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((item: CartItem) => {
    setItems((current) => {
      const match = current.find(
        (existing) =>
          existing.slug === item.slug && existing.packSize === item.packSize,
      );

      if (!match) {
        return [...current, item];
      }

      return current.map((existing) =>
        existing.slug === item.slug && existing.packSize === item.packSize
          ? { ...existing, quantity: existing.quantity + item.quantity }
          : existing,
      );
    });
  }, []);

  const updateQuantity = useCallback(
    (slug: ProductSlug, packSize: string, quantity: number) => {
      setItems((current) =>
        current
          .map((item) =>
            item.slug === slug && item.packSize === packSize
              ? { ...item, quantity }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    },
    [],
  );

  const removeItem = useCallback((slug: ProductSlug, packSize: string) => {
    setItems((current) =>
      current.filter(
        (item) => !(item.slug === slug && item.packSize === packSize),
      ),
    );
  }, []);

  const value = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    return { items, addItem, updateQuantity, removeItem, subtotal, count };
  }, [addItem, items, removeItem, updateQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
