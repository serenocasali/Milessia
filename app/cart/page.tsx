'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface CartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    product: {
      id: string;
      title: string;
      handle: string;
      featuredImage?: {
        url: string;
        altText?: string;
      };
    };
    price: {
      amount: string;
      currencyCode: string;
    };
  };
}

interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    totalAmount: {
      amount: string;
      currencyCode: string;
    };
  };
  lines: {
    edges: Array<{
      node: CartLine;
    }>;
  };
}

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [initializing, setInitializing] = useState(false);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const response = await fetch('/api/cart');
      const data = await response.json();
      setCart(data.cart);
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const initializeCart = async () => {
    setInitializing(true);
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
      });
      const data = await response.json();
      setCart(data.cart);
    } catch (error) {
      console.error('Error initializing cart:', error);
    } finally {
      setInitializing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm text-gray-600">Loading cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium">Cart</span>
        </nav>
      </div>

      {/* Page Title */}
      <div className="bg-white text-center py-16 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black">
          WARENKORB
        </h1>
      </div>

      {/* Content */}
      {!cart ? (
        // Empty State - No Cart
        <div className="text-center py-24">
          <h2 className="text-2xl font-bold mb-4">
            DEIN WARENKORB IST LEER
          </h2>
          <button
            onClick={initializeCart}
            disabled={initializing}
            className="inline-block bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {initializing ? 'INITIALISIERE...' : 'WARENKORB INITIALISIEREN'}
          </button>
        </div>
      ) : cart.lines.edges.length === 0 ? (
        // Empty Cart
        <div className="text-center py-24">
          <h2 className="text-2xl font-bold mb-4">
            DEIN WARENKORB IST LEER
          </h2>
          <Link
            href="/"
            className="inline-block bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
          >
            WEITER EINKAUFEN
          </Link>
        </div>
      ) : (
        // Cart with Items
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              {cart.lines.edges.map((edge) => {
                const line = edge.node;
                const product = line.merchandise.product;
                const image = line.merchandise.product.featuredImage;
                const price = parseFloat(line.merchandise.price.amount);
                const currency = line.merchandise.price.currencyCode;

                return (
                  <div key={line.id} className="border border-black p-6 mb-4">
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <div className="w-32 h-40 bg-gray-100 flex-shrink-0 overflow-hidden">
                        {image ? (
                          <Image
                            src={image.url}
                            alt={image.altText || product.title}
                            width={128}
                            height={160}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-xs text-gray-400">IMAGE</span>
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <Link href={`/p/${product.handle}`}>
                          <h3 className="font-bold mb-2 hover:opacity-60 transition-opacity">
                            {product.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-600 mb-2">
                          {line.merchandise.title}
                        </p>
                        <p className="font-medium mb-4">
                          {currency} {price.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-600">
                          Quantity: {line.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="border border-black p-6 sticky top-6">
                <h2 className="font-bold mb-6">BESTELLÜBERSICHT</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Zwischensumme</span>
                    <span>
                      {cart.cost.totalAmount.currencyCode}{' '}
                      {parseFloat(cart.cost.totalAmount.amount).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Versand</span>
                    <span>KOSTENLOS</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-3 border-t">
                    <span>TOTAL</span>
                    <span>
                      {cart.cost.totalAmount.currencyCode}{' '}
                      {parseFloat(cart.cost.totalAmount.amount).toFixed(2)}
                    </span>
                  </div>
                </div>

                {cart.checkoutUrl ? (
                  <a
                    href={cart.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-black text-white text-center py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
                  >
                    WEITER ZUM CHECKOUT
                  </a>
                ) : (
                  <button
                    disabled
                    className="block w-full bg-gray-200 text-gray-500 text-center py-4 text-xs font-bold uppercase tracking-[0.15em] cursor-not-allowed"
                  >
                    CHECKOUT NICHT VERFÜGBAR
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
