import Link from "next/link";

export default function SiciliaPage() {
  return (
    <div className="min-h-screen bg-white pt-[140px]">
      {/* Breadcrumbs */}
      <nav className="breadcrumbs py-4 px-6 text-sm text-[#666] font-dmsans">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span className="mx-2">></span>
        <Link href="/toepfe" className="hover:underline">
          Töpfe
        </Link>
        <span className="mx-2">></span>
        <span>Sicilia</span>
      </nav>

      {/* Header */}
      <section className="category-header py-16 px-6 border-b border-[#E5E5E5]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-4xl md:text-5xl font-light tracking-wide mb-6">
            SICILIA
          </h1>
          <p className="font-dmsans text-lg text-[#666] mb-4 leading-relaxed">
            Mediterranean warmth meets timeless elegance. Each piece carries
            the soul of Sicilian pottery traditions—sun-baked clay, ancient
            techniques, and the unhurried beauty of island life.
          </p>
          <p className="font-dmsans text-sm italic text-[#999]">
            Sun-baked terracotta, olive groves
          </p>
        </div>
      </section>

      {/* Products placeholder */}
      <section className="products-section py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center text-[#666] py-20">
            <p className="font-dmsans text-lg mb-4">Collection coming soon...</p>
            <p className="font-dmsans text-sm mb-8">
              Handcrafted pieces inspired by Mediterranean pottery traditions
            </p>
            <Link
              href="/toepfe"
              className="inline-block font-dmsans text-sm uppercase tracking-wider border border-[#E5E5E5] px-6 py-3 hover:border-black transition-colors"
            >
              Explore Other Collections
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

