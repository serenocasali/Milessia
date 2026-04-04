'use client';

import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import Link from 'next/link';
import { useWishlist } from '@/hooks/useWishlist';

export default function ExplorePage() {
  // Filter State
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [selectedSpace, setSelectedSpace] = useState<string[]>([]);
  const [selectedForm, setSelectedForm] = useState<string[]>([]);
  const [selectedEdition, setSelectedEdition] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);

  // Infinite Scroll State
  const [products, setProducts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);

  const PRODUCTS_PER_PAGE = 16;

  // Alle möglichen Produkte (Pflanzen + Töpfe)
  const getAllProducts = () => {
    const pflanzenNames = [
      "MONSTERA DELICIOSA",
      "STRELITZIA NICOLAI",
      "FICUS LYRATA",
      "OLIVE TREE",
      "PALM TREE",
      "SNAKE PLANT",
      "BIRD OF PARADISE",
      "RUBBER PLANT"
    ];

    const toepfeNames = [
      "TERRACOTTA POT",
      "CERAMIC PLANTER",
      "CONCRETE POT",
      "MINIMAL PLANTER",
      "VINTAGE POT",
      "STONE PLANTER",
      "MODERN POT",
      "CLASSIC PLANTER"
    ];

    const allProducts: any[] = [];

    // Generiere Pflanzen
    for (let i = 0; i < 50; i++) {
      allProducts.push({
        id: `plant-${i}`,
        name: `${pflanzenNames[i % pflanzenNames.length]} ${Math.floor(i / pflanzenNames.length) + 1}`,
        price: Math.floor(Math.random() * 400) + 200,
        handle: `plant-${i}`,
        type: 'pflanzen',
        category: 'Pflanzen'
      });
    }

    // Generiere Töpfe
    for (let i = 0; i < 30; i++) {
      allProducts.push({
        id: `pot-${i}`,
        name: `${toepfeNames[i % toepfeNames.length]} ${Math.floor(i / toepfeNames.length) + 1}`,
        price: Math.floor(Math.random() * 150) + 50,
        handle: `pot-${i}`,
        type: 'toepfe',
        category: 'Töpfe'
      });
    }

    return allProducts;
  };

  // Shuffle Array (Fisher-Yates)
  const shuffleArray = (array: any[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Generate Random Products
  const generateRandomProducts = (count: number) => {
    const allProducts = getAllProducts();
    const shuffled = shuffleArray(allProducts);
    return shuffled.slice(0, count);
  };

  // Load initial products
  useEffect(() => {
    setProducts(generateRandomProducts(PRODUCTS_PER_PAGE));
  }, []);

  // Load more products
  const loadMoreProducts = () => {
    if (loading || !hasMore) return;

    setLoading(true);

    setTimeout(() => {
      const newProducts = generateRandomProducts(PRODUCTS_PER_PAGE);

      // Stop after 80 products
      if (products.length >= 80) {
        setHasMore(false);
      } else {
        setProducts(prev => [...prev, ...newProducts]);
        setPage(prev => prev + 1);
      }

      setLoading(false);
    }, 800);
  };

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMoreProducts();
        }
      },
      { threshold: 0.1 }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
    };
  }, [loading, hasMore, page, products.length]);

  // Filter Options
  const spaceOptions = [
    { id: 'live', title: 'Live', count: 28 },
    { id: 'dining', title: 'Dining', count: 18 },
    { id: 'rest', title: 'Rest', count: 15 },
    { id: 'create', title: 'Create', count: 22 },
  ];

  const formOptions = [
    { id: 'grandeur', title: 'Grandeur', count: 12 },
    { id: 'classic', title: 'Classic', count: 24 },
    { id: 'petite', title: 'Petite', count: 18 },
  ];

  const editionOptions = [
    { id: 'favourite', title: 'Favourite', count: 8 },
    { id: 'new-arrival', title: 'New Arrival', count: 12 },
    { id: 'limited', title: 'Limited', count: 5 },
  ];

  const toggleSpace = (id: string) => {
    setSelectedSpace(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleForm = (id: string) => {
    setSelectedForm(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleEdition = (id: string) => {
    setSelectedEdition(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSelectedSpace([]);
    setSelectedForm([]);
    setSelectedEdition([]);
    setPriceRange([0, 1000]);
  };

  // Refresh with new random products
  const refreshProducts = () => {
    setProducts(generateRandomProducts(PRODUCTS_PER_PAGE));
    setPage(1);
    setHasMore(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* Hero Section */}
      <div className="relative w-full" style={{ height: '70vh' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
          <span className="text-gray-400 text-3xl font-light">
            EXPLORE
          </span>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium">Explore</span>
        </nav>
      </div>

      {/* Category Title */}
      <div className="bg-white text-center py-16 border-b border-black">
        <h1 className="text-4xl font-bold uppercase tracking-[0.2em] text-black mb-4">
          EXPLORE
        </h1>
        <p className="text-sm text-gray-600 uppercase tracking-wider mb-4">
          Zufällige Auswahl aus allen Kollektionen
        </p>
        
        {/* Refresh Button */}
        <button
          onClick={refreshProducts}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider underline hover:opacity-60 transition-opacity"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
          </svg>
          Neue Auswahl laden
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b border-black sticky top-[48px] z-30">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <button
            onClick={() => setFilterOpen(true)}
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-black hover:opacity-60 transition-opacity"
          >
            FILTER
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="6" x2="20" y2="6"/>
              <line x1="4" y1="12" x2="20" y2="12"/>
              <line x1="4" y1="18" x2="20" y2="18"/>
            </svg>
          </button>

          <button
            onClick={() => setSortOpen(true)}
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-black hover:opacity-60 transition-opacity"
          >
            SORT BY
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 divide-x divide-y divide-black border-t border-l border-black gap-0">
        {products.map((product, index) => (
          <Link
            key={`${product.id}-${index}`}
            href={`/${product.type}/${product.handle}`}
            className="group block relative"
          >
            <div className="relative w-full aspect-[3/4] bg-white overflow-hidden">
              <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                <span className="text-gray-400 text-xl">IMAGE</span>
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 left-4 bg-white border border-black px-3 py-1 z-10">
                <span className="text-xs font-bold uppercase">{product.category}</span>
              </div>

              {/* Bookmark Icon */}
              <button 
                className="absolute top-4 right-4 z-10 hover:opacity-60 transition-opacity"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleWishlist(product.id);
                }}
              >
                <svg 
                  width="22" 
                  height="22" 
                  viewBox="0 0 24 24" 
                  fill={isInWishlist(product.id) ? "currentColor" : "none"} 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  className="text-black"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
              </button>
            </div>

            <div className="bg-white p-6 text-center">
              <h3 className="text-sm font-bold uppercase tracking-wide text-black mb-2">
                {product.name}
              </h3>
              <p className="text-sm text-black">CHF {product.price}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Loading Indicator */}
      {hasMore && (
        <div ref={loaderRef} className="py-12 text-center border-t border-black">
          {loading && (
            <div className="flex items-center justify-center gap-3">
              <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm uppercase tracking-wider">LOADING MORE PRODUCTS...</span>
            </div>
          )}
        </div>
      )}

      {/* End Message */}
      {!hasMore && products.length > PRODUCTS_PER_PAGE && (
        <div className="py-12 text-center border-t border-black">
          <p className="text-sm text-gray-600 mb-4">
            You've viewed all {products.length} products
          </p>
          <button
            onClick={refreshProducts}
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
            </svg>
            NEUE AUSWAHL LADEN
          </button>
        </div>
      )}

      {/* Back to Top Button */}
      {products.length > PRODUCTS_PER_PAGE && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors shadow-xl z-30"
          aria-label="Back to top"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
        </button>
      )}

      {/* Filter Sidebar */}
      {filterOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-30 z-40" onClick={() => setFilterOpen(false)} />
          
          <div className="fixed top-0 right-0 h-full w-full md:w-96 bg-white z-50 shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-bold uppercase tracking-[0.2em]">FILTER</h2>
                <button onClick={() => setFilterOpen(false)} className="hover:opacity-60">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Space Filter */}
              <div className="mb-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-black mb-4">SPACE</h3>
                <div className="space-y-1">
                  {spaceOptions.map((option) => (
                    <label key={option.id} className="flex items-center justify-between py-3 cursor-pointer hover:opacity-60">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedSpace.includes(option.id)}
                          onChange={() => toggleSpace(option.id)}
                          className="w-5 h-5 border-2 border-black rounded-none"
                        />
                        <span className="text-sm text-black">{option.title}</span>
                      </div>
                      <span className="text-sm text-gray-600">({option.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-black mb-8" />

              {/* Form Filter */}
              <div className="mb-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-black mb-4">FORM</h3>
                <div className="space-y-1">
                  {formOptions.map((option) => (
                    <label key={option.id} className="flex items-center justify-between py-3 cursor-pointer hover:opacity-60">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedForm.includes(option.id)}
                          onChange={() => toggleForm(option.id)}
                          className="w-5 h-5 border-2 border-black rounded-none"
                        />
                        <span className="text-sm text-black">{option.title}</span>
                      </div>
                      <span className="text-sm text-gray-600">({option.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-black mb-8" />

              {/* Edition Filter */}
              <div className="mb-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-black mb-4">EDITION</h3>
                <div className="space-y-1">
                  {editionOptions.map((option) => (
                    <label key={option.id} className="flex items-center justify-between py-3 cursor-pointer hover:opacity-60">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedEdition.includes(option.id)}
                          onChange={() => toggleEdition(option.id)}
                          className="w-5 h-5 border-2 border-black rounded-none"
                        />
                        <span className="text-sm text-black">{option.title}</span>
                      </div>
                      <span className="text-sm text-gray-600">({option.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-black mb-8" />

              {/* Price Filter */}
              <div className="mb-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-black mb-4">PRICE</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span>CHF {priceRange[0]}</span>
                    <span>CHF {priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <button
                  onClick={clearFilters}
                  className="border-2 border-black bg-white text-black py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-100 transition-colors"
                >
                  CLEAR
                </button>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
                >
                  APPLY
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Sort Modal */}
      {sortOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-30 z-40" onClick={() => setSortOpen(false)} />
          
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white z-50 shadow-xl p-8 w-96">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold uppercase tracking-[0.2em]">SORT BY</h2>
              <button onClick={() => setSortOpen(false)} className="hover:opacity-60">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-3">
              {['Price: Low to High', 'Price: High to Low', 'Newest', 'Name: A-Z', 'Name: Z-A'].map((option) => (
                <button
                  key={option}
                  onClick={() => setSortOpen(false)}
                  className="block w-full text-left text-sm py-3 hover:opacity-60 transition-opacity"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
