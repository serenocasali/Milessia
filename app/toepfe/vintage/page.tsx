import Link from "next/link";

export default function VintagePage() {
  return (
    <div className="min-h-screen bg-white pt-[140px]">
      <nav className="breadcrumbs py-4 px-6 text-sm text-[#666] font-dmsans">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span className="mx-2">></span>
        <Link href="/toepfe" className="hover:underline">
          Töpfe
        </Link>
        <span className="mx-2">></span>
        <span>Vintage</span>
      </nav>

      <section className="category-header py-16 px-6 border-b border-[#E5E5E5]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-4xl md:text-5xl font-light tracking-wide mb-6">
            VINTAGE
          </h1>
          <p className="font-dmsans text-lg text-[#666] mb-4 leading-relaxed">
            Timeless designs with history. Classic forms that have stood the
            test of time, carrying stories from decades past into contemporary
            spaces.
          </p>
          <p className="font-dmsans text-sm italic text-[#999]">
            Inherited beauty, lasting stories
          </p>
        </div>
      </section>

      <section className="products-section py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center text-[#666] py-20">
            <p className="font-dmsans text-lg mb-4">Collection coming soon...</p>
            <p className="font-dmsans text-sm mb-8">
              Classic designs with timeless appeal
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

