"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WishlistItem {
  id: string;
  title: string;
  price: string;
  image: string;
  handle?: string;
}

interface WishlistState {
  items: WishlistItem[];
  itemCount: number;
  addItem: (item: WishlistItem) => void;
  removeItem: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      itemCount: 0,

      addItem: (item) => {
        const items = get().items;
        if (!items.find((i) => i.id === item.id)) {
          set({
            items: [...items, item],
            itemCount: get().itemCount + 1,
          });
        }
      },

      removeItem: (id) => {
        set({
          items: get().items.filter((i) => i.id !== id),
          itemCount: Math.max(0, get().itemCount - 1),
        });
      },

      isWishlisted: (id) => {
        return get().items.some((item) => item.id === id);
      },

      clearWishlist: () => set({ items: [], itemCount: 0 }),
    }),
    {
      name: "milessia-wishlist",
    }
  )
);

