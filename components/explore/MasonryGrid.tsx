"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/shopify";

type ContentBlock = {
  type: "product" | "mood" | "text";
  data: any;
  size: "small" | "medium" | "large";
};

type MasonryGridProps = {
  blocks: ContentBlock[];
};

export default function MasonryGrid({ blocks }: MasonryGridProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  return (
    <div className="masonry-grid-container px-4 md:px-6 lg:px-12 pb-20">
      {/* CSS Grid with asymmetric layout */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-2 md:gap-3 lg:gap-4 auto-rows-[150px] md:auto-rows-[180px] lg:auto-rows-[200px]">
        {blocks.map((block, idx) => {
          const gridSpan = getGridSpan(block.size);
          const rowSpan = getRowSpan(block.size);
          
          return (
            <div
              key={idx}
              className={`${gridSpan} ${rowSpan} transition-all duration-300`}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {block.type === "product" && (
                <ProductBlock
                  product={block.data}
                  isHovered={hoveredIndex === idx}
                />
              )}
              
              {block.type === "mood" && (
                <MoodBlock mood={block.data} />
              )}
              
              {block.type === "text" && (
                <TextBlock text={block.data} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Grid span based on size (responsive)
function getGridSpan(size: string): string {
  // Mobile: all items span 1 column
  // Tablet: small=1, medium=2, large=3
  // Desktop: small=3, medium=4, large=6
  switch (size) {
    case "small":
      return "col-span-1 md:col-span-1 lg:col-span-3";
    case "medium":
      return "col-span-1 md:col-span-2 lg:col-span-4";
    case "large":
      return "col-span-2 md:col-span-3 lg:col-span-6";
    default:
      return "col-span-1 md:col-span-1 lg:col-span-3";
  }
}

function getRowSpan(size: string): string {
  switch (size) {
    case "small":
      return "row-span-2 md:row-span-2 lg:row-span-2"; // 300px mobile, 360px tablet, 400px desktop
    case "medium":
      return "row-span-3 md:row-span-3 lg:row-span-3"; // 450px mobile, 540px tablet, 600px desktop
    case "large":
      return "row-span-4 md:row-span-4 lg:row-span-4"; // 600px mobile, 720px tablet, 800px desktop
    default:
      return "row-span-2";
  }
}

// Product Block
function ProductBlock({
  product,
  isHovered,
}: {
  product: Product;
  isHovered: boolean;
}) {
  const firstImage = product.images?.[0];
  const imageSrc = firstImage?.src || firstImage?.url || "";
  
  return (
    <Link
      href={`/pflanzen/${product.handle}`}
      className="block w-full h-full relative group overflow-hidden bg-[#F5F5F0] border border-[#E5E5E5] transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      {/* Image */}
      {imageSrc ? (
        <div
          className="absolute inset-0 transition-transform duration-500"
          style={{
            backgroundImage: `url(${imageSrc})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: isHovered ? "scale(1.05)" : "scale(1)",
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300" />
      )}
      
      {/* Overlay Info - appears on hover */}
      <div
        className={`
        absolute inset-x-0 bottom-0 p-4 lg:p-6 bg-gradient-to-t from-black/80 via-black/60 to-transparent
        transition-opacity duration-300
        ${isHovered ? "opacity-100" : "opacity-0"}
      `}
      >
        <h3 className="font-dmsans text-white text-xs md:text-sm uppercase tracking-[0.1em] mb-1">
          {product.title}
        </h3>
        {product.price && (
          <p className="font-dmsans text-white/80 text-xs">
            {product.price}
          </p>
        )}
      </div>
      
      {/* Edition Badge (if applicable) */}
      {product.tags?.some((tag) => tag.includes("edition-new")) && (
        <div className="absolute top-3 left-3 px-2 py-1 bg-black text-white font-dmsans text-[9px] uppercase tracking-[0.1em]">
          New
        </div>
      )}
    </Link>
  );
}

// Mood Block
function MoodBlock({ mood }: { mood: { image: string; caption: string } }) {
  return (
    <div
      className="w-full h-full relative overflow-hidden"
      style={{
        backgroundImage: mood.image,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {mood.caption && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <p className="font-playfair text-white text-lg md:text-2xl font-light tracking-wide px-6 text-center drop-shadow-lg">
            {mood.caption}
          </p>
        </div>
      )}
    </div>
  );
}

// Text Block
function TextBlock({
  text,
}: {
  text: { quote: { text: string; author: string | null } };
}) {
  return (
    <div className="w-full h-full flex items-center justify-center p-6 md:p-8 bg-[#F8F8F8] border border-[#E5E5E5]">
      <div className="text-center">
        <blockquote className="font-dmsans text-sm md:text-base lg:text-lg leading-relaxed mb-3 text-[#333] italic">
          &ldquo;{text.quote.text}&rdquo;
        </blockquote>
        {text.quote.author && (
          <cite className="font-dmsans text-xs md:text-sm text-[#666] not-italic">
            — {text.quote.author}
          </cite>
        )}
      </div>
    </div>
  );
}

