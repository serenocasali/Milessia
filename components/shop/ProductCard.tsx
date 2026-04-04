"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/shopify";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Get first image or placeholder
  const firstImage = product.images?.[0];
  const imageSrc = firstImage?.src || firstImage?.url || "";
  const atmosphere = product.metafields?.herkunft || "";

  return (
    <Link
      href={`/pflanzen/${product.handle}`}
      className="block group relative bg-white transition-opacity duration-300 hover:opacity-85"
    >
      {/* Product Image */}
      <div className="relative w-full aspect-square overflow-hidden bg-[#F5F5F0]">
        {imageSrc ? (
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url(${imageSrc})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute bottom-4 right-4 w-7 h-7 border border-black rounded-full flex items-center justify-center bg-white transition-all duration-200 hover:bg-black z-10"
          aria-label="Add to wishlist"
        >
          <Heart
            size={14}
            className={`transition-colors duration-200 ${isWishlisted ? "fill-black text-black" : "text-black"}`}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="font-dmsans text-[11px] font-semibold uppercase tracking-[0.1em] leading-[1.4] mb-2">
          {product.title}
        </h3>
        <p className="font-dmsans text-[13px] font-medium mb-2">{product.price}</p>
        {atmosphere && (
          <p className="font-dmsans text-[10px] text-[#666] capitalize">{atmosphere}</p>
        )}
      </div>
    </Link>
  );
}

