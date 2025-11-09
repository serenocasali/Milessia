import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct, getProducts } from "@/lib/shopify";
import { FILTER_CONFIG } from "@/lib/filters";
import Gallery from "@/app/shop/[handle]/ui/Gallery";
import Accordions from "@/app/shop/[handle]/ui/Accordions";
import type { Product } from "@/lib/shopify";

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  
  // Fetch product
  const product = await getProduct(handle);
  
  if (!product) {
    notFound();
  }
  
  // Extract categories from tags
  const categories = extractCategories(product.tags || []);
  
  // Get related products (same atmosphere or form)
  const relatedProducts = await getRelatedProducts(product);

  return (
    <div className="min-h-screen bg-white pt-[140px]">
      {/* Breadcrumbs */}
      <nav className="border-b border-[#E5E5E5] py-4 px-6 lg:px-12">
        <div className="flex items-center font-dmsans text-[11px] text-[#666]">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/studio" className="hover:text-black transition-colors">
            Studio
          </Link>
          {categories.atmosphere && (
            <>
              <span className="mx-2">/</span>
              <Link
                href={`/studio/${categories.atmosphere.value}`}
                className="hover:text-black transition-colors"
              >
                {categories.atmosphere.title}
              </Link>
            </>
          )}
          <span className="mx-2">/</span>
          <span className="text-black">{product.title}</span>
        </div>
      </nav>
      
      <div className="flex flex-col lg:flex-row">
        {/* Left: Images (55%) */}
        <div className="lg:w-[55%] border-r border-[#E5E5E5]">
          <Gallery images={product.images} />
        </div>
        
        {/* Right: Product Info (45%) */}
        <div className="lg:w-[45%] p-8 lg:p-12">
          {/* Header */}
          <div className="mb-8">
            {categories.edition && categories.edition.badge && (
              <span className="inline-block px-3 py-1 bg-black text-white font-dmsans text-[9px] uppercase tracking-[0.15em] mb-4">
                {categories.edition.badge}
              </span>
            )}
            
            <h1 className="font-playfair text-[28px] font-normal uppercase tracking-[0.05em] mb-2">
              {product.title}
            </h1>
            
            {product.origin && (
              <p className="font-dmsans text-[12px] text-[#666] mb-6 italic">
                {product.origin}
              </p>
            )}
            
            {product.price && (
              <p className="font-dmsans text-[24px] font-semibold text-black mb-8">
                {product.price}
              </p>
            )}
          </div>
          
          <div className="border-t border-[#E5E5E5] pt-8 mb-8">
            {/* Product Details */}
            <div className="space-y-6 text-sm mb-8">
              {categories.atmosphere && (
                <div>
                  <h3 className="font-dmsans text-[10px] uppercase tracking-[0.2em] font-semibold mb-2 text-black">
                    Atmosphere
                  </h3>
                  <Link
                    href={`/studio/${categories.atmosphere.value}`}
                    className="font-dmsans text-[13px] text-black hover:underline"
                  >
                    {categories.atmosphere.title}
                  </Link>
                </div>
              )}
              
              {categories.space && (
                <div>
                  <h3 className="font-dmsans text-[10px] uppercase tracking-[0.2em] font-semibold mb-2 text-black">
                    Space
                  </h3>
                  <p className="font-dmsans text-[13px] text-black">
                    {categories.space.title}
                  </p>
                </div>
              )}
              
              {categories.form && (
                <div>
                  <h3 className="font-dmsans text-[10px] uppercase tracking-[0.2em] font-semibold mb-2 text-black">
                    Form
                  </h3>
                  <p className="font-dmsans text-[13px] text-black">
                    {categories.form.title}
                    {categories.form.size && ` (${categories.form.size})`}
                  </p>
                </div>
              )}
            </div>
            
            {/* Add to Cart */}
            <button className="w-full bg-black text-white font-dmsans text-[12px] uppercase tracking-[0.15em] py-[18px] transition-transform duration-200 hover:scale-[1.02] mb-8">
              ADD TO CART
            </button>
          </div>
          
          {/* Accordions */}
          <Accordions product={product} />
        </div>
      </div>
      
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-[#E5E5E5] py-12 px-6 lg:px-12">
          <h2 className="font-dmsans text-[10px] uppercase tracking-[0.2em] font-semibold mb-8 text-center">
            Related Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {relatedProducts.map((p) => (
              <Link
                key={p.handle}
                href={`/studio/${p.handle}`}
                className="group"
              >
                <div className="aspect-square bg-[#F5F5F0] mb-3 group-hover:opacity-80 transition-opacity" />
                <h3 className="font-dmsans text-[11px] uppercase tracking-[0.1em] mb-1">
                  {p.title}
                </h3>
                {p.price && (
                  <p className="font-dmsans text-[13px]">{p.price}</p>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Helper: Extract categories from tags
function extractCategories(tags: string[]) {
  const categories = {
    atmosphere: null as any,
    space: null as any,
    form: null as any,
    edition: null as any,
  };
  
  for (const tag of tags) {
    if (tag.startsWith("atmosphere-")) {
      const value = tag.replace("atmosphere-", "");
      categories.atmosphere = findInConfig("atmosphere", value);
    }
    if (tag.startsWith("space-")) {
      const value = tag.replace("space-", "");
      categories.space = findInConfig("space", value);
    }
    if (tag.startsWith("form-")) {
      const value = tag.replace("form-", "");
      categories.form = findInConfig("form", value);
    }
    if (tag.startsWith("edition-")) {
      const value = tag.replace("edition-", "");
      categories.edition = findInConfig("edition", value);
    }
  }
  
  return categories;
}

function findInConfig(filterType: string, value: string) {
  return FILTER_CONFIG[filterType]?.options?.find(
    (opt) => opt.value === value
  );
}

// Helper: Get related products
async function getRelatedProducts(product: Product) {
  const allProducts = await getProducts();
  
  // Find products with same atmosphere or form tag
  const atmosphereTag = product.tags?.find((t) => t.startsWith("atmosphere-"));
  const formTag = product.tags?.find((t) => t.startsWith("form-"));
  
  return allProducts
    .filter((p) => p.handle !== product.handle) // Exclude current product
    .filter((p) => {
      if (!p.tags) return false;
      return (
        (atmosphereTag && p.tags.includes(atmosphereTag)) ||
        (formTag && p.tags.includes(formTag))
      );
    })
    .slice(0, 4); // Max 4 related products
}

