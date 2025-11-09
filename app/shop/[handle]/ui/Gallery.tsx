"use client";

import { useState } from "react";

export default function Gallery({ images }: { images: any[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  
  if (!images || images.length === 0) {
    return (
      <div className="w-full h-[85vh] bg-gray-100 flex items-center justify-center">
        <p className="text-gray-400">No images available</p>
      </div>
    );
  }

  const currentImage = images[activeIndex];

  return (
    <div className="w-full">
      {/* Main Image */}
      <div className="relative w-full bg-white">
        <img 
          src={currentImage.url || currentImage.src}
          alt={currentImage.altText || currentImage.alt || "Product"}
          className="w-full h-[85vh] object-contain"
        />
      </div>
      
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 mt-4 overflow-x-auto">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`flex-shrink-0 ${
                idx === activeIndex ? 'border-2 border-black' : 'border border-gray-300'
              }`}
            >
              <img 
                src={img.url || img.src}
                alt={img.altText || img.alt || `Thumbnail ${idx + 1}`}
                className="w-20 h-24 object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


