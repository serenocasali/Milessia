export type ProductImage = { 
  id: string; 
  src?: string; 
  url?: string;
  alt?: string;
  altText?: string;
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
};

export async function getProduct(handle: string): Promise<Product | null> {
  const storeDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
  const storefrontToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  // Pre-request diagnostics
  console.log("=== SHOPIFY API REQUEST ===");
  console.log("Handle:", handle);
  console.log("Endpoint:", `https://${storeDomain}/api/2024-10/graphql.json`);
  console.log("Has Token:", !!storefrontToken);
  console.log("===========================");

  const query = `
    query getProduct($handle: String!) {
      product(handle: $handle) {
        id
        title
        handle
        description
        priceRange { minVariantPrice { amount currencyCode } }
        images(first: 5) { edges { node { url altText id } } }
        variants(first: 1) { edges { node { id title priceV2 { amount currencyCode } } } }
      }
    }
  `;

  const endpoint = `https://${storeDomain}/api/2024-10/graphql.json`;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": storefrontToken || "",
      },
      body: JSON.stringify({ query, variables: { handle } }),
      next: { revalidate: 30 },
    });

    const json = await res.json();
    console.log("Shopify Response:", JSON.stringify(json, null, 2));

    if (json.errors) {
      console.error("=== SHOPIFY GRAPHQL ERRORS ===");
      console.error("Number of errors:", json.errors.length);
      json.errors.forEach((error: any, index: number) => {
        console.error(`\nError #${index + 1}:`);
        console.error("Message:", error.message);
        console.error("Path:", error.path);
        console.error("Locations:", JSON.stringify(error.locations, null, 2));
        console.error("Extensions:", JSON.stringify(error.extensions, null, 2));
      });
      console.error("\nFull error response:", JSON.stringify(json, null, 2));
      console.error("================================");
      return null;
    }

    const p = json.data?.product;
    if (!p) return null;

    const amount = p.priceRange?.minVariantPrice?.amount as string | undefined;
    const currency = p.priceRange?.minVariantPrice?.currencyCode as string | undefined;
    const price = amount && currency ? `${currency} ${parseFloat(amount).toFixed(0)}` : undefined;

    const images: ProductImage[] = (p.images?.edges ?? []).map((e: any, i: number) => ({
      id: e.node.id ?? String(i + 1),
      src: `url(${e.node.url})`,
      alt: e.node.altText ?? p.title,
    }));

    return {
      handle: p.handle,
      title: p.title,
      price,
      shortDescription: p.description,
      images,
      metafields: undefined,
      tags: undefined,
    };
  } catch (err) {
    console.error("Error fetching product:", err);
    return null;
  }
}


