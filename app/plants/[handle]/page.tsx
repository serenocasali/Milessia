import Image from 'next/image';
import Link from 'next/link';
import { shopifyFetch } from '@/lib/shopify';
import { notFound } from 'next/navigation';

interface Product {
  id: string;
  handle: string;
  title: string;
  descriptionHtml?: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  images: {
    edges: Array<{
      node: {
        url: string;
        altText?: string;
        width?: number;
        height?: number;
      };
    }>;
  };
  variants: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        availableForSale: boolean;
      };
    }>;
  };
  metafields: {
    edges: Array<{
      node: {
        namespace: string;
        key: string;
        value: string;
      };
    }>;
  };
}

async function getProduct(handle: string): Promise<Product | null> {
  const query = `
    query GetProduct($handle: String!) {
      product(handle: $handle) {
        id
        handle
        title
        descriptionHtml
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        images(first: 10) {
          edges {
            node {
              url
              altText
              width
              height
            }
          }
        }
        variants(first: 10) {
          edges {
            node {
              id
              title
              availableForSale
            }
          }
        }
        metafields(identifiers: [
          {namespace: "milessia", key: "origin"},
          {namespace: "milessia", key: "age"},
          {namespace: "milessia", key: "climate_impact"},
          {namespace: "milessia", key: "preferences"}
        ]) {
          edges {
            node {
              namespace
              key
              value
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch({
    query,
    variables: { handle },
  });

  if (!response.data || !response.data.product) {
    console.error('Error fetching product: Product not found');
    return null;
  }

  return response.data.product;
}

export default async function ProductDetailPage({
  params,
}: {
  params: { handle: string };
}) {
  const product = await getProduct(params.handle);

  if (!product) {
    notFound();
  }

  const heroImage = product.images.edges[0]?.node;
  const firstVariant = product.variants.edges[0]?.node;
  const price = `${product.priceRange.minVariantPrice.currencyCode} ${parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2)}`;

  // Extract metafields
  const metafields: Record<string, string> = {};
  product.metafields.edges.forEach((edge) => {
    if (edge.node.namespace === 'milessia') {
      metafields[edge.node.key] = edge.node.value;
    }
  });

  const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN!;
  const addToCartUrl = firstVariant
    ? `https://${domain}/cart/${firstVariant.id.split('/').pop()}:1`
    : '#';

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/plants" className="hover:opacity-60 transition-opacity">
            Plants
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium">{product.title}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Hero Image */}
          <div className="relative w-full aspect-square bg-gray-100">
            {heroImage ? (
              <Image
                src={heroImage.url}
                alt={heroImage.altText || product.title}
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
              {price}
            </p>

            {/* Description */}
            {product.descriptionHtml && (
              <div
                className="text-sm text-black mb-8 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
            )}

            {/* Metafields Sections */}
            {metafields.origin && (
              <div className="mb-6 border-b border-black pb-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-black mb-2">
                  ORIGIN
                </h2>
                <p className="text-sm text-black">{metafields.origin}</p>
              </div>
            )}

            {metafields.age && (
              <div className="mb-6 border-b border-black pb-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-black mb-2">
                  AGE
                </h2>
                <p className="text-sm text-black">{metafields.age}</p>
              </div>
            )}

            {metafields.climate_impact && (
              <div className="mb-6 border-b border-black pb-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-black mb-2">
                  CLIMATE IMPACT
                </h2>
                <p className="text-sm text-black">{metafields.climate_impact}</p>
              </div>
            )}

            {metafields.preferences && (
              <div className="mb-6 border-b border-black pb-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-black mb-2">
                  PREFERENCES
                </h2>
                <p className="text-sm text-black">{metafields.preferences}</p>
              </div>
            )}

            {/* Add to Cart Button */}
            {firstVariant && firstVariant.availableForSale ? (
              <a
                href={addToCartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors text-center mt-8"
              >
                ADD TO CART
              </a>
            ) : (
              <button
                disabled
                className="inline-block bg-gray-200 text-gray-500 px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] cursor-not-allowed text-center mt-8"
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
