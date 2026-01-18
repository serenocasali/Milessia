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

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!;
const storefrontAccessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN!;

const shopifyEndpoint = `https://${domain}/api/2024-01/graphql.json`;

async function shopifyFetch({
  query,
  variables,
}: {
  query: string;
  variables?: any;
}) {
  try {
    const result = await fetch(shopifyEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 60 },
    });

    if (!result.ok) {
      console.error("Shopify API Error:", result.status, result.statusText);
      return { data: null, error: `HTTP Error: ${result.status}` };
    }

    return await result.json();
  } catch (error) {
    console.error("Shopify Fetch Error:", error);
    return { data: null, error: String(error) };
  }
}

function formatPrice(amount?: string, currencyCode?: string) {
  if (!amount || !currencyCode) return undefined;
  const numericAmount = Number.parseFloat(amount);
  if (Number.isNaN(numericAmount)) return undefined;
  return `${currencyCode} ${numericAmount.toFixed(0)}`;
}

function normalizeProduct(product: any): Product {
  const amount = product.priceRange?.minVariantPrice?.amount as string | undefined;
  const currency = product.priceRange?.minVariantPrice?.currencyCode as
    | string
    | undefined;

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
    price: formatPrice(amount, currency),
    images,
    metafields: undefined,
    tags: product.tags,
  };
}

// Get all products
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

  const response = await shopifyFetch({ query });

  if (response.error) {
    console.error("Error fetching products:", response.error);
    return [];
  }

  return response.data?.products?.edges?.map((edge: any) => edge.node) || [];
}

export async function getProducts(): Promise<Product[]> {
  const products = await getAllProducts();
  return products.map((product: any) => normalizeProduct(product));
}

// Get single product by handle
export async function getProduct(handle: string): Promise<Product | null> {
  const query = `
    query GetProduct($handle: String!) {
      product(handle: $handle) {
        id
        title
        handle
        description
        descriptionHtml
        tags
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
          maxVariantPrice {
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
              priceV2 {
                amount
                currencyCode
              }
              availableForSale
              selectedOptions {
                name
                value
              }
            }
          }
        }
        collections(first: 5) {
          edges {
            node {
              title
              handle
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

  if (response.error) {
    console.error("Error fetching product:", response.error);
    return null;
  }

  const product = response.data?.product;
  if (!product) return null;

  return normalizeProduct(product);
}

// Get all collections
export async function getAllCollections() {
  const query = `
    query GetAllCollections {
      collections(first: 50) {
        edges {
          node {
            id
            title
            handle
            description
            image {
              url
              altText
              width
              height
            }
            products(first: 1) {
              edges {
                node {
                  id
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch({ query });

  if (response.error) {
    console.error("Error fetching collections:", response.error);
    return [];
  }

  return response.data?.collections?.edges?.map((edge: any) => edge.node) || [];
}

// Get products by collection
export async function getCollectionProducts(handle: string) {
  const query = `
    query GetCollectionProducts($handle: String!) {
      collection(handle: $handle) {
        id
        title
        handle
        description
        image {
          url
          altText
        }
        products(first: 100) {
          edges {
            node {
              id
              title
              handle
              description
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
    }
  `;

  const response = await shopifyFetch({
    query,
    variables: { handle },
  });

  if (response.error) {
    console.error("Error fetching collection products:", response.error);
      return null;
    }

  return response.data?.collection || null;
}

// Create checkout
export async function createCheckout(lineItems: any[]) {
  const query = `
    mutation CheckoutCreate($input: CheckoutCreateInput!) {
      checkoutCreate(input: $input) {
        checkout {
          id
          webUrl
          lineItems(first: 10) {
            edges {
              node {
                title
                quantity
              }
            }
          }
        }
        checkoutUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const response = await shopifyFetch({
    query,
    variables: {
      input: { lineItems },
    },
  });

  if (response.error) {
    console.error("Error creating checkout:", response.error);
    return null;
  }

  return response.data?.checkoutCreate?.checkout || null;
}

export { shopifyFetch };
