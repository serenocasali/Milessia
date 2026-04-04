'use client';

import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function PlantDetailPage() {
  const params = useParams();
  const handle = params.handle as string;
  
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  // Placeholder Produkt
  const product = {
    name: handle.toUpperCase().replace(/-/g, ' '),
    price: "CHF 450",
    images: [
      '/placeholder-1.jpg',
      '/placeholder-2.jpg', 
      '/placeholder-3.jpg',
      '/placeholder-4.jpg'
    ],
    sizes: ['Small (50-70cm)', 'Medium (80-100cm)', 'Large (120-150cm)'],
    
    // 4 Hauptkriterien (OHNE Emoticons!)
    herkunft: "Ursprungsland oder -region der Pflanze",
    alter: "Geschätztes Alter bei aktueller Größe",
    klimawirkung: "Luftreinigung & CO₂-Bindung",
    vorlieben: "Lichtbedarf, Luftfeuchtigkeit & Gießverhalten",
    
    description: "Half-Zip Sweater in grey cotton camionneur knit for Men.",
    details: "Complete care instructions and specifications",
    shipping: "Complimentary 2-4 days shipping. 30 days free return.",
  };

  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black">
          <Link href="/" className="hover:opacity-60 transition-opacity">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/pflanzen" className="hover:opacity-60 transition-opacity">Pflanzen</Link>
          <span className="mx-2">/</span>
          <span className="font-medium">{product.name}</span>
        </nav>
      </div>

      {/* Product Layout: Scrollable Left + Sticky Right */}
      <div className="flex flex-col lg:flex-row">
        
        {/* LEFT: Scrollable Images */}
        <div className="lg:w-1/2 border-r border-black">
          {product.images.map((img, i) => (
            <div key={i} className="relative w-full border-b border-black last:border-b-0">
              <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center">
                <span className="text-gray-400 text-2xl">PRODUCT IMAGE {i + 1}</span>
              </div>
              
              {/* Bookmark nur auf erstem Bild */}
              {i === 0 && (
                <button className="absolute top-6 right-6 hover:opacity-60 transition-opacity z-10">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-black">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>

        {/* RIGHT: Sticky Product Info */}
        <div className="lg:w-1/2 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
          <div className="p-8 lg:p-12">
            
            {/* Product Header */}
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-bold uppercase tracking-wide text-black mb-3">
                {product.name}
              </h1>
              <p className="text-lg text-black mb-6">
                {product.price}
              </p>
              <p className="text-sm text-gray-700 leading-relaxed mb-8">
                {product.description}
              </p>
            </div>

            {/* Horizontale Linie */}
            <div className="border-t border-black mb-8" />

            {/* 4 Hauptkriterien (OHNE Emoticons) */}
            <div className="space-y-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-wider text-black font-medium mb-1">
                  Herkunft:
                </p>
                <p className="text-sm text-gray-700">
                  {product.herkunft}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-black font-medium mb-1">
                  Alter:
                </p>
                <p className="text-sm text-gray-700">
                  {product.alter}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-black font-medium mb-1">
                  Klimawirkung:
                </p>
                <p className="text-sm text-gray-700">
                  {product.klimawirkung}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-black font-medium mb-1">
                  Vorlieben:
                </p>
                <p className="text-sm text-gray-700">
                  {product.vorlieben}
                </p>
              </div>
            </div>

            {/* Horizontale Linie */}
            <div className="border-t border-black mb-8" />

            {/* Size Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs uppercase tracking-wider text-black">
                  Size: (DE/EU)
                </p>
                <button className="text-xs underline hover:opacity-60">
                  Size guide
                </button>
              </div>
              
              <select 
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full p-4 border border-black text-sm appearance-none bg-white"
              >
                <option value="">Select Size</option>
                {product.sizes.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            {/* Stock Info */}
            <div className="text-xs text-gray-600 mb-4">
              <p>Only 1 item left</p>
              <p>Estimated delivery date: 17/11/2025 - 20/11/2025</p>
            </div>

            {/* Add to Cart Button */}
            <button className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors mb-4">
              ADD TO CART
            </button>

            {/* Find in Store */}
            <button className="w-full text-center text-sm underline hover:opacity-60 mb-8">
              Find in store
            </button>

            {/* Horizontale Linie */}
            <div className="border-t border-black" />

            {/* Accordions */}
            <div className="divide-y divide-black">
              
              {/* Product Details */}
              <div>
                <button
                  onClick={() => toggleAccordion('details')}
                  className="w-full py-6 flex items-center justify-between text-left"
                >
                  <span className="text-xs uppercase tracking-wider font-medium text-black">
                    PRODUCT DETAILS
                  </span>
                  <svg 
                    className={`w-5 h-5 transition-transform ${openAccordion === 'details' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openAccordion === 'details' && (
                  <div className="pb-6 text-sm text-gray-700">
                    {product.details}
                  </div>
                )}
              </div>

              {/* Size & Fit */}
              <div>
                <button
                  onClick={() => toggleAccordion('size')}
                  className="w-full py-6 flex items-center justify-between text-left"
                >
                  <span className="text-xs uppercase tracking-wider font-medium text-black">
                    SIZE & FIT
                  </span>
                  <svg 
                    className={`w-5 h-5 transition-transform ${openAccordion === 'size' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openAccordion === 'size' && (
                  <div className="pb-6 text-sm text-gray-700">
                    Size guide and fit information.
                  </div>
                )}
              </div>

              {/* Shipping */}
              <div>
                <button
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full py-6 flex items-center justify-between text-left"
                >
                  <span className="text-xs uppercase tracking-wider font-medium text-black">
                    FREE SHIPPING, FREE RETURNS
                  </span>
                  <svg 
                    className={`w-5 h-5 transition-transform ${openAccordion === 'shipping' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pb-6 text-sm text-gray-700">
                    {product.shipping}
                  </div>
                )}
              </div>

              {/* Product Care */}
              <div>
                <button
                  onClick={() => toggleAccordion('care')}
                  className="w-full py-6 flex items-center justify-between text-left"
                >
                  <span className="text-xs uppercase tracking-wider font-medium text-black">
                    PRODUCT CARE
                  </span>
                  <svg 
                    className={`w-5 h-5 transition-transform ${openAccordion === 'care' ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openAccordion === 'care' && (
                  <div className="pb-6 text-sm text-gray-700">
                    Care instructions for your plant.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
