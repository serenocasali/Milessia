'use client';

import { useState, useEffect } from 'react';

/**
 * Simple hook for managing wishlist IDs in localStorage
 * Stores only product IDs as strings
 */
export function useWishlist() {
  const [items, setItems] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('milessia-wishlist-ids');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed.map((id) => String(id)));
        }
      }
    } catch (error) {
      console.error('Error loading wishlist from localStorage:', error);
      setItems([]);
    }
    setIsLoaded(true);
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('milessia-wishlist-ids', JSON.stringify(items));
      } catch (error) {
        console.error('Error saving wishlist to localStorage:', error);
      }
    }
  }, [items, isLoaded]);

  const isInWishlist = (id: string | number): boolean => {
    return items.includes(String(id));
  };

  const toggleWishlist = (id: string | number): void => {
    const idString = String(id);
    setItems((prev) => {
      if (prev.includes(idString)) {
        return prev.filter((itemId) => itemId !== idString);
      } else {
        return [...prev, idString];
      }
    });
  };

  return {
    items,
    isInWishlist,
    toggleWishlist,
  };
}
