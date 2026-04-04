import Link from "next/link";

export default function EmptyCart() {
  return (
    <div className="min-h-screen bg-white pt-[140px] flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <h1 className="font-dmsans text-3xl uppercase tracking-[0.1em] font-light mb-6 text-black">
          Your Cart is Empty
        </h1>
        
        <p className="font-dmsans text-[14px] text-[#666] mb-8 leading-relaxed max-w-md mx-auto">
          Start building your living space with our curated selection of
          architectural plants and refined accessories.
        </p>
        
        <div className="space-y-4">
          <Link
            href="/pflanzen/all"
            className="inline-block bg-black text-white px-8 py-4 font-dmsans text-[12px] uppercase tracking-[0.15em] hover:opacity-90 transition-opacity"
          >
            Explore Plants
          </Link>
          
          <div className="font-dmsans text-[13px] text-[#999]">or</div>
          
          <Link
            href="/winter-25"
            className="inline-block border border-black px-8 py-4 font-dmsans text-[12px] uppercase tracking-[0.15em] hover:bg-black hover:text-white transition-colors"
          >
            View Winter Collection
          </Link>
        </div>
      </div>
    </div>
  );
}

