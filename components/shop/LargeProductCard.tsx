"use client";

import Link from "next/link";
import type { Product } from "@/lib/shopify";

type LargeProductCardProps = {
  product: Product;
};

export default function LargeProductCard({ product }: LargeProductCardProps) {
  const firstImage = product.images?.[0];
  const imageSrc = firstImage?.src || firstImage?.url || "";

  return (
    <Link
      href={`/pflanzen/${product.handle}`}
      className="relative block w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden group"
    >
      {/* Large Image */}
      <div className="absolute inset-0 bg-[#F5F5F0]">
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
      </div>

      {/* Overlay Info */}
      <div className="absolute bottom-[60px] left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-12 py-8 text-center border border-black/10">
        <h3 className="font-dmsans text-[18px] font-semibold uppercase tracking-[0.15em] mb-3">
          {product.title}
        </h3>
        <p className="font-dmsans text-[16px] font-medium mb-5">{product.price}</p>
        <div className="inline-flex items-center justify-center px-8 py-3 border border-black text-[11px] uppercase tracking-[0.15em] transition-all duration-200 group-hover:bg-black group-hover:text-white">
          View
        </div>
      </div>
    </Link>
  );
}

