import Link from "next/link";

export default function ToepfePage() {
  return (
    <div className="min-h-screen bg-white pt-[140px]">
      {/* Hero Section */}
      <section className="hero-section py-20 px-6 text-center bg-[#F5F5F0]">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-playfair text-4xl md:text-5xl font-light tracking-wide mb-6">
            TÖPFE
          </h1>
          <p className="font-dmsans text-lg text-[#666] max-w-2xl mx-auto leading-relaxed">
            Curated collections of pots and planters. Each style tells a story,
            each design serves a purpose.
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="collections-section py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <CollectionCard
              href="/toepfe/sicilia"
              title="Sicilia"
              description="Mediterranean warmth meets timeless elegance. Handcrafted pots inspired by Sicilian pottery traditions."
              mood="Sun-baked terracotta, olive groves"
            />

            <CollectionCard
              href="/toepfe/studio"
              title="Studio"
              description="Professional workspace aesthetics. Clean lines and functional design for creative environments."
              mood="Workspace clarity, creative focus"
            />

            <CollectionCard
              href="/toepfe/minimal"
              title="Minimal"
              description="Pure forms, essential function. Stripped down to what matters most."
              mood="Quiet spaces, essential beauty"
            />

            <CollectionCard
              href="/toepfe/vintage"
              title="Vintage"
              description="Timeless designs with history. Classic forms that have stood the test of time."
              mood="Inherited beauty, lasting stories"
            />

            <CollectionCard
              href="/toepfe/essentials"
              title="Essentials"
              description="Fundamental pieces for every plant lover. Quality basics that never go out of style."
              mood="Everyday excellence, reliable beauty"
            />
          </div>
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

