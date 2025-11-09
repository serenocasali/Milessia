import Link from "next/link";

export default function StudioPage() {
  return (
    <div className="min-h-screen bg-white pt-[140px]">
      {/* Hero Section */}
      <section className="hero-section py-20 px-6 text-center bg-[#F5F5F0]">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-playfair text-4xl md:text-5xl font-light tracking-wide mb-6">
            STUDIO
          </h1>
          <p className="font-dmsans text-lg text-[#666] max-w-2xl mx-auto leading-relaxed">
            Architectural plants curated in thoughtful collections. Each
            selection tells a story of space, atmosphere, and intention.
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="collections-section py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <CollectionCard
              href="/studio/havanna-art-gallery"
              title="Havanna Art Gallery"
              description="Creative spaces where art and nature converge. Plants that inspire and complement artistic expression."
              mood="Gallery walls, creative energy"
            />

            <CollectionCard
              href="/studio/tokyo-loft"
              title="Tokyo Loft"
              description="Urban minimalism meets botanical precision. Clean lines and thoughtful plant placement for city living."
              mood="Urban zen, minimal elegance"
            />

            <CollectionCard
              href="/studio/casa-firenze"
              title="Casa Firenze"
              description="Tuscan warmth and Mediterranean light. Plants that bring the romance of Italian gardens indoors."
              mood="Terracotta warmth, Italian heritage"
            />

            <CollectionCard
              href="/studio/classic"
              title="Classic"
              description="Timeless plants for enduring spaces. Traditional favorites that never go out of style."
              mood="Heritage beauty, lasting appeal"
            />

            <CollectionCard
              href="/studio/grandeur"
              title="Grandeur"
              description="Statement plants for dramatic spaces. Large-scale botanical architecture that commands attention."
              mood="Dramatic scale, architectural presence"
            />

            <CollectionCard
              href="/studio/petite"
              title="Petite"
              description="Small plants with big personality. Compact botanical companions for intimate spaces."
              mood="Intimate spaces, gentle presence"
            />

            <CollectionCard
              href="/studio/oasis-05"
              title="Oasis-05"
              description="A curated selection of our most coveted plants. The fifth iteration of our signature collection."
              mood="Curated excellence, signature style"
            />
          </div>
        </div>
      </section>

      {/* Shop All CTA */}
      <section className="shop-all-cta py-16 px-6 text-center border-t border-[#E5E5E5]">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-playfair text-2xl font-light tracking-wide mb-4">
            Browse All Plants
          </h2>
          <p className="font-dmsans text-[#666] mb-8">
            Explore our complete selection with advanced filtering and search
          </p>
          <Link
            href="/studio/all"
            className="inline-block bg-black text-white px-8 py-3 font-dmsans text-sm uppercase tracking-wider hover:bg-[#333] transition-colors"
          >
            Shop All Plants
          </Link>
        </div>
      </section>
    </div>
  );
}

function CollectionCard({
  href,
  title,
  description,
  mood,
}: {
  href: string;
  title: string;
  description: string;
  mood: string;
}) {
  return (
    <Link href={href} className="collection-card group block">
      {/* Image placeholder */}
      <div className="aspect-[4/5] bg-gradient-to-br from-gray-200 to-gray-300 mb-6 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-400 group-hover:from-gray-300 group-hover:to-gray-500 transition-all duration-500" />
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="font-dmsans text-xl uppercase tracking-wide group-hover:opacity-60 transition-opacity">
          {title}
        </h3>
        <p className="font-dmsans text-sm text-[#666] leading-relaxed">
          {description}
        </p>
        <p className="font-dmsans text-xs italic text-[#999]">{mood}</p>
      </div>
    </Link>
  );
}
