'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import Link from 'next/link';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';

export default function WishlistPage() {
  const [activeTab, setActiveTab] = useState<'saved' | 'cart'>('saved');
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      size: item.size || 'Medium',
      image: item.image,
      handle: item.handle,
      type: item.type,
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium">Saved Items</span>
        </nav>
      </div>

      {/* Page Title */}
      <div className="bg-white text-center py-16 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black">
          SAVED ITEMS
        </h1>
        {wishlistItems.length === 0 && (
          <p className="text-sm text-gray-600 mt-4">
            Your list is empty
          </p>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-black sticky top-[48px] bg-white z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-8 px-6">
          <button
            onClick={() => setActiveTab('saved')}
            className={`py-4 text-xs font-bold uppercase tracking-[0.15em] transition-colors relative ${
              activeTab === 'saved' 
                ? 'text-black' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            SAVED ITEMS
            {activeTab === 'saved' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('cart')}
            className={`py-4 text-xs font-bold uppercase tracking-[0.15em] transition-colors relative ${
              activeTab === 'cart' 
                ? 'text-black' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            CART
            {activeTab === 'cart' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* SAVED ITEMS TAB */}
        {activeTab === 'saved' && (
          <>
            {wishlistItems.length === 0 ? (
              // Empty State
              <div className="text-center py-24">
                <svg 
                  className="w-16 h-16 mx-auto mb-6 text-gray-400"
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
                <h2 className="text-2xl font-bold uppercase tracking-wide mb-4">
                  DEINE LISTE IST LEER
                </h2>
                <p className="text-sm text-gray-600 mb-8">
                  Save items you love to view them later
                </p>
                <Link
                  href="/winter-25"
                  className="inline-block bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
                >
                  WEITER EINKAUFEN
                </Link>
              </div>
            ) : (
              // Items Grid - DYNAMISCH
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistItems.map((item) => (
                  <div key={item.id} className="border border-black">
                    
                    {/* Image */}
                    <div className="relative w-full aspect-[3/4] bg-gray-100">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-gray-400 text-xl">IMAGE</span>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="absolute top-4 right-4 w-8 h-8 bg-white border border-black flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* Stock Status */}
                      {!item.inStock && (
                        <div className="absolute bottom-4 left-4 right-4 bg-white border border-black py-2 px-3 text-center">
                          <span className="text-xs font-bold uppercase">OUT OF STOCK</span>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-6">
                      <Link 
                        href={`/${item.type}/${item.handle}`}
                        className="block hover:opacity-60 transition-opacity"
                      >
                        <h3 className="text-sm font-bold uppercase tracking-wide mb-2">
                          {item.name}
                        </h3>
                        {item.size && (
                          <p className="text-sm text-gray-600 mb-2">
                            {item.size}
                          </p>
                        )}
                        <p className="text-sm font-medium mb-4">
                          CHF {item.price}
                        </p>
                      </Link>

                      {/* Add to Cart Button */}
                      {item.inStock ? (
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="w-full bg-black text-white py-3 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
                        >
                          IN DEN WARENKORB
                        </button>
                      ) : (
                        <button
                          disabled
                          className="w-full bg-gray-200 text-gray-500 py-3 text-xs font-bold uppercase tracking-[0.15em] cursor-not-allowed"
                        >
                          AUSVERKAUFT
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* CART TAB */}
        {activeTab === 'cart' && (
          <div className="text-center py-24">
            <p className="text-sm text-gray-600 mb-8">
              View your cart items
            </p>
            <Link
              href="/cart"
              className="inline-block bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
            >
              GO TO CART
            </Link>
          </div>
        )}
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-black text-white w-12 h-12 md:w-14 md:h-14 flex items-center justify-center hover:bg-gray-800 transition-colors z-50 shadow-lg"
          aria-label="Back to top"
        >
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <path d="M18 15l-6-6-6 6"/>
          </svg>
        </button>
      )}
    </div>
  );
}
