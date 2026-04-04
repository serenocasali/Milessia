import "server-only";
import { PRODUCT_BY_HANDLE } from "./shopify.queries";

/**
 * Central Shopify Storefront API client
 * Server-only module for secure API calls
 */

export interface ShopifyFetchResponse<T = any> {
  data: T | null;
  errors?: Array<{
    message: string;
    locations?: Array<{ line: number; column: number }>;
    path?: Array<string | number>;
  }>;
}

interface ShopifyFetchOptions {
  query: string;
  variables?: Record<string, any>;
}

/**
 * Fetch data from Shopify Storefront API
 * @param query - GraphQL query string
 * @param variables - Optional variables for the query
 * @returns Typed response with data and errors
 */
export async function shopifyFetch<T = any>({
  query,
  variables,
}: ShopifyFetchOptions): Promise<ShopifyFetchResponse<T>> {
  // Validate environment variables
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const accessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION || "2026-01";

  if (!domain) {
    throw new Error(
      "SHOPIFY_STORE_DOMAIN environment variable is missing. Please set it in .env.local"
    );
  }

  if (!accessToken) {
    throw new Error(
      "SHOPIFY_STOREFRONT_ACCESS_TOKEN environment variable is missing. Please set it in .env.local"
    );
  }

  const endpoint = `https://${domain}/api/${apiVersion}/graphql.json`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": accessToken,
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `Shopify API Error (${response.status} ${response.statusText}):`,
        errorText
      );
      throw new Error(
        `Shopify API request failed: ${response.status} ${response.statusText}`
      );
    }

    const result: ShopifyFetchResponse<T> = await response.json();

    // Check for GraphQL errors
    if (result.errors && result.errors.length > 0) {
      const errorMessages = result.errors
        .map((err) => err.message)
        .join(", ");
      console.error("Shopify GraphQL Errors:", result.errors);
      throw new Error(`Shopify GraphQL errors: ${errorMessages}`);
    }

    return result;
  } catch (error) {
    if (error instanceof Error) {
      console.error("Shopify Fetch Error:", error.message);
      throw error;
    }
    console.error("Shopify Fetch Error:", error);
    throw new Error(`Failed to fetch from Shopify: ${String(error)}`);
  }
}

// Legacy type exports for backward compatibility
export type ProductImage = { 
  id?: string;
  src?: string; 
  url?: string;
  alt?: string;
  altText?: string;
  width?: number;
  height?: number;
};

export type Product = {
  id?: string;
  handle: string;
  title: string;
  origin?: string;
  price?: string;
  shortDescription?: string;
  images: ProductImage[];
  metafields?: Record<string, string | undefined>;
  tags?: string[];
  description?: string;
  descriptionHtml?: string;
};

// Legacy function exports for backward compatibility
// These will be deprecated in favor of using shopifyFetch directly with queries
export async function getProduct(handle: string): Promise<Product | null> {
  try {
    const response = await shopifyFetch({
      query: PRODUCT_BY_HANDLE,
      variables: { handle },
    });

    if (!response.data || !response.data.product) {
      return null;
    }

    const product = response.data.product;
    const amount = product.priceRange?.minVariantPrice?.amount as string | undefined;
    const currency = product.priceRange?.minVariantPrice?.currencyCode as string | undefined;

    const images: ProductImage[] = (product.images?.edges ?? []).map(
      (edge: any, index: number) => ({
        id: edge.node.id ?? String(index + 1),
        url: edge.node.url,
        altText: edge.node.altText ?? product.title,
        width: edge.node.width,
        height: edge.node.height,
      })
    );

    return {
      id: product.id,
      handle: product.handle,
      title: product.title,
      description: product.description,
      descriptionHtml: product.descriptionHtml,
      shortDescription: product.description,
      price: amount && currency ? `${currency} ${parseFloat(amount).toFixed(2)}` : undefined,
      images,
      tags: product.tags,
    };
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function getAllProducts() {
  const query = `
    query GetAllProducts {
      products(first: 100) {
        edges {
          node {
            id
            title
            handle
            description
            tags
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 5) {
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
                  priceV2 {
                    amount
                    currencyCode
                  }
                  availableForSale
                }
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await shopifyFetch({ query });
    return response.data?.products?.edges?.map((edge: any) => edge.node) || [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}
