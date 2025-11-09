"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  variantId: string;
  title: string;
  price: string;
  image: string;
  quantity: number;
  handle?: string;
  attributes?: {
    form?: string;
    atmosphere?: string;
    space?: string;
  };
}

interface CartState {
  items: CartItem[];
  itemCount: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      itemCount: 0,

      addItem: (item) => {
        const items = get().items;
        const existingItem = items.find((i) => i.id === item.id);

        if (existingItem) {
          set({
            items: items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
            itemCount: get().itemCount + 1,
          });
        } else {
          set({
            items: [...items, { ...item, quantity: 1 }],
            itemCount: get().itemCount + 1,
          });
        }
      },

      removeItem: (id) => {
        const items = get().items;
        const item = items.find((i) => i.id === id);

        set({
          items: items.filter((i) => i.id !== id),
          itemCount: Math.max(0, get().itemCount - (item?.quantity || 0)),
        });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        const items = get().items;
        const oldItem = items.find((i) => i.id === id);
        const oldQuantity = oldItem?.quantity || 0;

        set({
          items: items.map((i) => (i.id === id ? { ...i, quantity } : i)),
          itemCount: get().itemCount - oldQuantity + quantity,
        });
      },

      clearCart: () => set({ items: [], itemCount: 0 }),
    }),
    {
      name: "milessia-cart",
    }
  )
);

