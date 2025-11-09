import type { FilterState } from "./filters";
import { FILTER_CONFIG } from "./filters";

export function buildShopifyTags(filters: FilterState): string[] {
  const tags: string[] = [];

  Object.entries(filters).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;

    const config = FILTER_CONFIG[key];
    if (!config || key === "priceMin" || key === "priceMax") return;

    if (config.type === "single-select" && config.options) {
      const option = config.options.find((opt) => opt.value === value);
      if (option) {
        tags.push(option.tag);
      }
    }
  });

  return tags;
}

export function buildFilterStateFromURL(searchParams: URLSearchParams): FilterState {
  const state: FilterState = {};

  // Parse single-select filters
  Object.keys(FILTER_CONFIG).forEach((key) => {
    const config = FILTER_CONFIG[key];
    if (config.type === "single-select" && searchParams.has(key)) {
      const value = searchParams.get(key);
      if (value) {
        (state as any)[key] = value;
      }
    }
  });

  // Parse price range
  if (searchParams.has("priceMin")) {
    const min = parseInt(searchParams.get("priceMin") || "0", 10);
    if (!isNaN(min)) state.priceMin = min;
  }
  if (searchParams.has("priceMax")) {
    const max = parseInt(searchParams.get("priceMax") || "0", 10);
    if (!isNaN(max)) state.priceMax = max;
  }

  return state;
}

export function buildURLFromFilterState(basePath: string, filters: FilterState): string {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    params.set(key, String(value));
  });

  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

export async function getFilteredProducts(filters: FilterState) {
  // This will integrate with Shopify API
  // For now, return placeholder
  const tags = buildShopifyTags(filters);
  
  // TODO: Implement actual Shopify query with tags
  // const query = buildShopifyProductsQuery(tags);
  // const products = await fetchShopifyStorefront(query);
  
  // Client-side price filtering would happen here if needed
  // return products.filter(p => {
  //   const price = parseFloat(p.priceRange.minVariantPrice.amount);
  //   return price >= (filters.priceMin || 0) && 
  //          price <= (filters.priceMax || 999999);
  // });
  
  return [];
}

