import Link from "next/link";
import Image from "next/image";
import { shopifyFetch } from "@/lib/shopify";
import { COLLECTION_BY_HANDLE } from "@/lib/shopify.queries";
import { notFound } from "next/navigation";

interface CollectionPageProps {
  params: Promise<{ collectionHandle: string }>;
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { collectionHandle } = await params;

  const response = await shopifyFetch({
    query: COLLECTION_BY_HANDLE,
    variables: { handle: collectionHandle },
  });

  if (!response.data || !response.data.collection) {
    notFound();
  }

  const collection = response.data.collection;
  const products = collection.products?.edges || [];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium">{collection.title}</span>
        </nav>
      </div>

      {/* Collection Header */}
      <div className="bg-white text-center py-16 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black mb-4">
          {collection.title}
        </h1>
        {collection.description && (
          <p className="text-sm text-gray-600 max-w-2xl mx-auto px-6">
            {collection.description}
          </p>
        )}
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {products.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-sm text-gray-600">No products found in this collection</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((edge: any) => {
              const product = edge.node;
              const featuredImage = product.featuredImage || product.images?.edges?.[0]?.node;
              const price = product.priceRange?.minVariantPrice;
              const priceFormatted = price
                ? `${price.currencyCode} ${parseFloat(price.amount).toFixed(2)}`
                : "Price unavailable";

              return (
                <Link
                  key={product.id}
                  href={`/p/${product.handle}`}
                  className="group border border-black hover:opacity-80 transition-opacity"
                >
                  {/* Image */}
                  <div className="relative w-full aspect-[3/4] bg-gray-100 overflow-hidden">
                    {featuredImage ? (
                      <Image
                        src={featuredImage.url}
                        alt={featuredImage.altText || product.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-gray-400 text-sm">No Image</span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-6 bg-white">
                    <h3 className="text-sm font-bold uppercase tracking-wide mb-2 text-black">
                      {product.title}
                    </h3>
                    <p className="text-sm font-medium text-black">{priceFormatted}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
