'use client';

import { useState } from 'react';

interface AddToCartButtonProps {
  variantId: string;
  disabled?: boolean;
}

export default function AddToCartButton({ variantId, disabled = false }: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddToCart = async () => {
    if (disabled || loading) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/cart/lines', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          variantId,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.errors?.[0]?.message || 'Failed to add to cart');
      }

      // Success - reload page to show updated cart
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add to cart');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <button
        onClick={handleAddToCart}
        disabled={disabled || loading}
        className={`w-full py-4 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
          disabled || loading
            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
            : 'bg-black text-white hover:bg-gray-800'
        }`}
      >
        {loading ? 'ADDING...' : disabled ? 'OUT OF STOCK' : 'ADD TO CART'}
      </button>
      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}
