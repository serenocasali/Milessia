import Image from "next/image";
import Link from "next/link";
import { shopifyFetch } from "@/lib/shopify";
import { PRODUCT_BY_HANDLE } from "@/lib/shopify.queries";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";

interface ProductPageProps {
  params: Promise<{ productHandle: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { productHandle } = await params;

  const response = await shopifyFetch({
    query: PRODUCT_BY_HANDLE,
    variables: { handle: productHandle },
  });

  if (!response.data || !response.data.product) {
    notFound();
  }

  const product = response.data.product;
  const featuredImage = product.featuredImage || product.images?.edges?.[0]?.node;
  const firstVariant = product.variants?.edges?.[0]?.node;
  const price = firstVariant?.price || product.priceRange?.minVariantPrice;
  const priceFormatted = price
    ? `${price.currencyCode} ${parseFloat(price.amount).toFixed(2)}`
    : "Price unavailable";

  // Extract metafields
  const metafields: Record<string, string> = {};
  product.metafields?.edges?.forEach((edge: any) => {
    if (edge.node.namespace === "care" || edge.node.namespace === "facts") {
      metafields[edge.node.key] = edge.node.value;
    }
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium">{product.title}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative w-full aspect-square bg-gray-100">
            {featuredImage ? (
              <Image
                src={featuredImage.url}
                alt={featuredImage.altText || product.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-gray-400 text-lg">No Image</span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black mb-4">
              {product.title}
            </h1>

            <p className="text-2xl font-medium text-black mb-8">
              {priceFormatted}
            </p>

            {/* Description */}
            {product.descriptionHtml && (
              <div
                className="text-sm text-black mb-8 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
            )}

            {/* Metafields */}
            {(metafields.light || metafields.water || metafields.difficulty || metafields.origin) && (
              <div className="space-y-3 mb-8 border-t border-black pt-6">
                {metafields.light && (
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-black w-24">
                      LIGHT:
                    </span>
                    <span className="text-sm text-black">{metafields.light}</span>
                  </div>
                )}
                {metafields.water && (
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-black w-24">
                      WATER:
                    </span>
                    <span className="text-sm text-black">{metafields.water}</span>
                  </div>
                )}
                {metafields.difficulty && (
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-black w-24">
                      DIFFICULTY:
                    </span>
                    <span className="text-sm text-black">{metafields.difficulty}</span>
                  </div>
                )}
                {metafields.origin && (
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-black w-24">
                      ORIGIN:
                    </span>
                    <span className="text-sm text-black">{metafields.origin}</span>
                  </div>
                )}
              </div>
            )}

            {/* Add to Cart Button */}
            {firstVariant ? (
              <AddToCartButton
                variantId={firstVariant.id}
                disabled={!firstVariant.availableForSale}
              />
            ) : (
              <button
                disabled
                className="w-full py-4 bg-gray-200 text-gray-500 text-xs font-bold uppercase tracking-[0.15em] cursor-not-allowed"
              >
                OUT OF STOCK
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
