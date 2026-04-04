import { shopifyFetch } from "@/lib/shopify";
import { notFound } from "next/navigation";

const DEBUG_QUERY = `
  query DebugShopify {
    shop {
      name
    }
    products(first: 5) {
      nodes {
        title
        handle
      }
    }
    collections(first: 5) {
      nodes {
        title
        handle
      }
    }
  }
`;

export default async function DebugShopifyPage() {
  // Only allow in development
  if (process.env.NODE_ENV === "production") {
    notFound();
  }
  let shopData: any = null;
  let error: string | null = null;

  try {
    const response = await shopifyFetch({
      query: DEBUG_QUERY,
    });

    if (!response.data) {
      throw new Error("No data returned from Shopify API");
    }

    shopData = response.data;
  } catch (err) {
    if (err instanceof Error) {
      error = err.message;
    } else {
      error = String(err);
    }
  }

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-black">
          Shopify Debug Page
        </h1>
        <p className="text-sm text-gray-600 mb-8">
          This page is only visible in development mode.
        </p>

        {error ? (
          <div className="bg-red-50 border border-red-200 rounded p-6 mb-6">
            <h2 className="text-xl font-bold text-red-800 mb-2">Error</h2>
            <p className="text-red-700 font-mono text-sm">{error}</p>
            <p className="text-red-600 text-sm mt-4">
              Please check your Shopify environment variables in .env.local:
              <br />
              - SHOPIFY_STORE_DOMAIN
              <br />
              - SHOPIFY_STOREFRONT_ACCESS_TOKEN
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Shop Info */}
            {shopData?.shop && (
              <section className="border border-black p-6">
                <h2 className="text-xl font-bold mb-4 text-black">Shop</h2>
                <p className="text-sm text-black">
                  <span className="font-semibold">Name:</span> {shopData.shop.name}
                </p>
              </section>
            )}

            {/* Collections */}
            {shopData?.collections?.nodes && (
              <section className="border border-black p-6">
                <h2 className="text-xl font-bold mb-4 text-black">
                  Collections ({shopData.collections.nodes.length})
                </h2>
                {shopData.collections.nodes.length === 0 ? (
                  <p className="text-sm text-gray-600">No collections found.</p>
                ) : (
                  <ul className="space-y-2">
                    {shopData.collections.nodes.map((collection: any, index: number) => (
                      <li key={index} className="text-sm text-black">
                        <span className="font-semibold">{collection.title}</span>
                        {" → "}
                        <a
                          href={`/c/${collection.handle}`}
                          className="text-blue-600 underline hover:text-blue-800"
                        >
                          /c/{collection.handle}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* Products */}
            {shopData?.products?.nodes && (
              <section className="border border-black p-6">
                <h2 className="text-xl font-bold mb-4 text-black">
                  Products ({shopData.products.nodes.length})
                </h2>
                {shopData.products.nodes.length === 0 ? (
                  <p className="text-sm text-gray-600">No products found.</p>
                ) : (
                  <ul className="space-y-2">
                    {shopData.products.nodes.map((product: any, index: number) => (
                      <li key={index} className="text-sm text-black">
                        <span className="font-semibold">{product.title}</span>
                        {" → "}
                        <a
                          href={`/p/${product.handle}`}
                          className="text-blue-600 underline hover:text-blue-800"
                        >
                          /p/{product.handle}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* Success Message */}
            {shopData && (
              <div className="bg-green-50 border border-green-200 rounded p-4">
                <p className="text-green-800 text-sm font-semibold">
                  ✓ Successfully connected to Shopify Storefront API
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
