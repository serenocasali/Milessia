import Link from 'next/link';
import Image from 'next/image';
import { shopifyFetch } from '@/lib/shopify';

interface Product {
  id: string;
  handle: string;
  title: string;
  price: string;
  images: {
    edges: Array<{
      node: {
        url: string;
        altText?: string;
      };
    }>;
  };
  tags: string[];
}

async function getProducts(): Promise<Product[]> {
  const query = `
    query GetProducts {
      products(first: 80) {
        edges {
          node {
            id
            handle
            title
            tags
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch({ query });

  if (!response.data || !response.data.products?.edges) {
    console.error('Error fetching products: Products not found');
    return [];
  }

  return response.data.products.edges.map((edge: any) => ({
    ...edge.node,
    price: `${edge.node.priceRange.minVariantPrice.currencyCode} ${parseFloat(edge.node.priceRange.minVariantPrice.amount).toFixed(2)}`,
  }));
}

export default async function PlantsPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium">Plants</span>
        </nav>
      </div>

      {/* Page Title */}
      <div className="bg-white text-center py-16 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black">
          PLANTS
        </h1>
        <p className="text-sm text-gray-600 mt-4">
          {products.length} products
        </p>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {products.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-sm text-gray-600">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => {
              const firstImage = product.images.edges[0]?.node;
              const hasNewInTag = product.tags.includes('new-in');
              const hasFavouriteTag = product.tags.includes('favourite');

              return (
                <Link
                  key={product.id}
                  href={`/plants/${product.handle}`}
                  className="group border border-black hover:opacity-80 transition-opacity"
                >
                  {/* Image Container */}
                  <div className="relative w-full aspect-[3/4] bg-gray-100 overflow-hidden">
                    {firstImage ? (
                      <Image
                        src={firstImage.url}
                        alt={firstImage.altText || product.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-gray-400 text-sm">No Image</span>
                      </div>
                    )}

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {hasNewInTag && (
                        <span className="bg-black text-white text-xs font-bold uppercase tracking-wider px-3 py-1">
                          NEW IN
                        </span>
                      )}
                      {hasFavouriteTag && (
                        <span className="bg-black text-white text-xs font-bold uppercase tracking-wider px-3 py-1">
                          FAVOURITE
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6 bg-white">
                    <h3 className="text-sm font-bold uppercase tracking-wide mb-2 text-black">
                      {product.title}
                    </h3>
                    <p className="text-sm font-medium text-black">
                      {product.price}
                    </p>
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
