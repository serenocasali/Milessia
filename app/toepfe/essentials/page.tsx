"use client";

import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useWishlist } from '@/contexts/WishlistContext';

export default function EssentialsPage() {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [filters, setFilters] = useState<{
    space: string | null;
  }>({
    space: null,
  });
  const [currentImages, setCurrentImages] = useState<{ [key: number]: number }>({});
  const [visibleProducts, setVisibleProducts] = useState(16);
  const [isLoading, setIsLoading] = useState(false);


  // Filter Options
  const spaceOptions = [
    { value: "live", label: "Live (Wohnzimmer)", count: 28 },
    { value: "dining", label: "Dining (Esszimmer)", count: 18 },
  ];

  // Generate Test Products
  const generateTestProducts = (count: number) => {
    const products = [];
    const names = [
      "TERRACOTTA POT",
      "CERAMIC PLANTER",
      "CONCRETE POT",
      "MINIMAL PLANTER",
      "VINTAGE POT",
      "STONE PLANTER",
      "MODERN POT",
      "CLASSIC PLANTER"
    ];
    
    for (let i = 1; i <= count; i++) {
      products.push({
        id: i,
        name: `${names[i % names.length]} ${Math.floor(i / names.length) + 1}`,
        handle: `essentials-pot-${i}`,
        price: Math.floor(Math.random() * 150) + 50,
        atmosphere: "Paris Montmartre",
        edition: i < 3 ? "New In" : i < 8 ? "Favourite" : "Limited",
        images: [
          '/placeholder-1.jpg',
          '/placeholder-2.jpg',
          '/placeholder-3.jpg',
        ],
      });
    }
    
    return products;
  };

  // Alle Produkte (später von Shopify)
  const allProducts = generateTestProducts(80);

  // Zeige nur die ersten X Produkte
  const displayedProducts = allProducts.slice(0, visibleProducts);

  // Load More Function
  const loadMoreProducts = () => {
    setIsLoading(true);
    
    // Simuliere Loading (entfernen bei echter API)
    setTimeout(() => {
      setVisibleProducts(prev => prev + 16);
      setIsLoading(false);
    }, 500);
  };

  // Check ob es mehr Produkte gibt
  const hasMoreProducts = visibleProducts < allProducts.length;

  const getCurrentImage = (productId: number) => {
    return currentImages[productId] || 0;
  };

  const setCurrentImage = (productId: number, imageIndex: number) => {
    setCurrentImages(prev => ({ ...prev, [productId]: imageIndex }));
  };

  const clearFilters = () => {
    setFilters({
      
      space: null,
    });
  };

  return (
    <div className="min-h-screen bg-white pt-12">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <div className="max-w-[1800px] mx-auto">
          <nav className="font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black">
            <Link href="/" className="hover:opacity-60 transition-opacity">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/toepfe" className="hover:opacity-60 transition-opacity">
              Töpfe
            </Link>
            <span className="mx-2">/</span>
            <span>Essentials</span>
          </nav>
        </div>
      </div>

      {/* Category Title - Zentriert */}
      <div className="bg-white text-center py-12 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black">
          ESSENTIALS
        
        <p className="text-sm text-gray-600 mt-4">
          Essentials Töpfe Kollektion
        </p></h1>
      </div>

      {/* Hero Image Section */}
      <div className="relative w-full" style={{ height: "70vh" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
          <span className="text-gray-400 text-3xl font-light">ESSENTIALS</span>
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="sticky top-[48px] bg-white border-b border-black px-6 py-4 z-40">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          {/* Links: Product Count */}
          <span className="font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black">
            {allProducts.length} Products
          </span>

          {/* Rechts: Filter & Sort */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setFilterOpen(true)}
              className="flex items-center gap-2 font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:opacity-60 transition-opacity"
            >
              FILTER BY
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path d="M6 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>

            <button
              onClick={() => setSortOpen(true)}
              className="flex items-center gap-2 font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:opacity-60 transition-opacity"
            >
              SORT BY
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <path d="M6 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 divide-x divide-y divide-black border-t border-l border-black gap-0">
          {displayedProducts.map((product) => {
            const currentImageIndex = getCurrentImage(product.id);
            const hasMultipleImages = product.images.length > 1;

            return (
              <Link key={product.id} href={`/toepfe/${product.handle}`} className="group block relative">
                  {/* Image Container */}
                  <div className="relative w-full aspect-[3/4] bg-white overflow-hidden">
                    {/* Placeholder Image */}
                    <div className="absolute inset-0 bg-gray-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <span className="text-gray-400 text-sm">PRODUCT IMAGE {currentImageIndex + 1}</span>
                    </div>

                    {/* Edition Badge */}
                    {product.edition && (
                      <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] z-10">
                        {product.edition}
                      </div>
                    )}

                    {/* Bookmark Icon - oben rechts, schwarz - IMMER SICHTBAR */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist({

                                              id: product.id.toString(),
                      name: product.name,
                      price: product.price,
                      image: product.images?.[0] || '/placeholder.jpg',
                      handle: product.handle,
                      type: 'toepfe',
                      inStock: true,
                    });
                      }}
                      className="absolute top-4 right-4 transition-opacity hover:opacity-60 z-10"
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill={isInWishlist(product.id.toString()) ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="text-black"
                      >
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                      </svg>
                    </button>

                    {/* Left Arrow */}
                    {hasMultipleImages && currentImageIndex > 0 && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setCurrentImage(product.id, currentImageIndex - 1);
                        }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
                      >
                        <ChevronLeft className="w-5 h-5 text-black" />
                      </button>
                    )}

                    {/* Right Arrow */}
                    {hasMultipleImages && currentImageIndex < product.images.length - 1 && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setCurrentImage(product.id, currentImageIndex + 1);
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
                      >
                        <ChevronRight className="w-5 h-5 text-black" />
                      </button>
                    )}

                    {/* Dots Indicator */}
                    {hasMultipleImages && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                        {product.images.map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full transition-colors ${
                              i === currentImageIndex ? "bg-black" : "bg-gray-400"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Text Block - WEISS mit schwarzem Text */}
                  <div className="bg-white p-6 text-center">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-black mb-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-black">
                      CHF {product.price}
                    </p>
                  </div>
              </Link>
            );
          })}
        </div>

        {/* Load More Section */}
        {hasMoreProducts && (
          <div className="py-12 text-center border-t border-black">
            <button
              onClick={loadMoreProducts}
              disabled={isLoading}
              className="bg-black text-white px-12 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'LOADING...' : 'LOAD MORE PRODUCTS'}
            </button>
            
            <p className="text-xs text-gray-600 mt-4">
              Showing {displayedProducts.length} of {allProducts.length} products
            </p>
          </div>
        )}

        {/* End of Products Message */}
        {!hasMoreProducts && allProducts.length > 16 && (
          <div className="py-12 text-center border-t border-black">
            <p className="text-sm text-gray-600">
              You've reached the end of the collection
            </p>
          </div>
        )}
      </div>

      {/* Filter Sidebar */}
      {filterOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setFilterOpen(false)}
          />
          <div className="absolute top-0 right-0 w-full md:w-[420px] h-full bg-white overflow-y-auto">
            {/* Filter Header */}
            <div className="sticky top-0 bg-white border-b border-black px-8 py-6 flex items-center justify-between z-10">
              {/* Links: X Button */}
              <button onClick={() => setFilterOpen(false)}>
                <X className="w-6 h-6" />
              </button>
              
              {/* Mitte: Titel */}
              <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-black">
                FILTER
              </h2>
              
              {/* Rechts: LEER (kein zweites X!) */}
              <div className="w-6" />
            </div>

            {/* Filter Content */}
            <div className="px-10 py-8 space-y-12">
              {/* Space Filter */}
              <div className="mb-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-black mb-4">SPACE</h3>
                <div className="space-y-4">
                  {spaceOptions.map((option) => (
                    <label key={option.value} className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center gap-4">
                        <input
                          type="radio"
                          name="space"
                          checked={filters.space === option.value}
                          onChange={() => setFilters({ ...filters, space: option.value })}
                          className="w-4 h-4 border border-black rounded-full appearance-none checked:bg-black checked:border checked:border-white checked:ring-2 checked:ring-black"
                        />
                        <span className="text-[13px] group-hover:opacity-60 transition-opacity">{option.label}</span>
                      </div>
                      <span className="text-[11px] text-gray-600">({option.count})</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Filter Footer */}
            <div className="sticky bottom-0 bg-white border-t border-black p-8 grid grid-cols-2 gap-4">
              <button
                onClick={clearFilters}
                className="flex-1 border-2 border-black bg-white text-black py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-100 transition-colors"
              >
                CLEAR
              </button>
              <button
                onClick={() => setFilterOpen(false)}
                className="py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
              >
                APPLY
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sort Modal */}
      {sortOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setSortOpen(false)}
          />
          <div className="absolute top-0 right-0 w-full md:w-[420px] h-full bg-white">
            {/* Sort Header */}
            <div className="border-b border-black px-8 py-6 flex items-center justify-between">
              {/* Links: X Button */}
              <button onClick={() => setSortOpen(false)}>
                <X className="w-6 h-6" />
              </button>
              
              {/* Mitte: Titel */}
              <h2 className="text-lg font-bold uppercase tracking-[0.2em] text-black">
                SORT BY
              </h2>
              
              {/* Rechts: LEER (kein zweites X!) */}
              <div className="w-6" />
            </div>

            {/* Sort Options */}
            <div className="px-10 py-8 space-y-4">
              {[
                "Latest Arrivals",
                "Ascending price",
                "Descending Price",
                "A-Z",
                "Z-A",
              ].map((option) => (
                <button
                  key={option}
                  onClick={() => setSortOpen(false)}
                  className="w-full py-5 px-6 border border-black text-left text-xs font-semibold uppercase tracking-[0.15em] hover:bg-gray-100 transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
