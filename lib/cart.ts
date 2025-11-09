// Cart utility functions for Shopify integration

export interface CartItem {
  id: string;
  variantId: string;
  title: string;
  price: string;
  image: string;
  quantity: number;
  attributes?: {
    form?: string;
    atmosphere?: string;
    space?: string;
  };
}

export interface Cart {
  id: string;
  items: CartItem[];
  updatedAt: string;
}

// Get cart from localStorage (client-side only)
export async function getCart(): Promise<Cart | null> {
  if (typeof window === "undefined") return null;
  
  const cartId = localStorage.getItem("cartId");
  if (!cartId) return null;
  
  // TODO: Fetch from Shopify Cart API
  // For now, return empty or use a client-side cart implementation
  
  const cartData = localStorage.getItem("cart");
  if (cartData) {
    try {
      return JSON.parse(cartData) as Cart;
    } catch {
      return null;
    }
  }
  
  return null;
}

// Update item quantity
export async function updateCartItem(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<void> {
  // TODO: Implement Shopify Cart API call
  // Mutation: cartLinesUpdate
  
  if (typeof window === "undefined") return;
  
  const cartData = localStorage.getItem("cart");
  if (cartData) {
    try {
      const cart: Cart = JSON.parse(cartData);
      const itemIndex = cart.items.findIndex((item) => item.id === lineId);
      
      if (itemIndex !== -1) {
        cart.items[itemIndex].quantity = quantity;
        cart.updatedAt = new Date().toISOString();
        localStorage.setItem("cart", JSON.stringify(cart));
      }
    } catch {
      // Handle error
    }
  }
}

// Remove item from cart
export async function removeFromCart(
  cartId: string,
  lineId: string
): Promise<void> {
  // TODO: Implement Shopify Cart API call
  // Mutation: cartLinesRemove
  
  if (typeof window === "undefined") return;
  
  const cartData = localStorage.getItem("cart");
  if (cartData) {
    try {
      const cart: Cart = JSON.parse(cartData);
      cart.items = cart.items.filter((item) => item.id !== lineId);
      cart.updatedAt = new Date().toISOString();
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch {
      // Handle error
    }
  }
}

// Redirect to checkout
export async function redirectToCheckout(cartId: string): Promise<void> {
  // TODO: Create checkout URL from Shopify
  // For now, redirect to a checkout page or Shopify checkout URL
  
  if (typeof window === "undefined") return;
  
  // This would be replaced with actual Shopify checkout URL
  window.location.href = "/checkout";
}

// Extract attributes from product tags
export function extractAttributes(tags: string[]): {
  form?: string;
  atmosphere?: string;
  space?: string;
} {
  const attributes: {
    form?: string;
    atmosphere?: string;
    space?: string;
  } = {};

  for (const tag of tags) {
    if (tag.startsWith("form-")) {
      attributes.form = tag.replace("form-", "").replace(/-/g, " ");
    }
    if (tag.startsWith("atmosphere-")) {
      attributes.atmosphere = tag.replace("atmosphere-", "").replace(/-/g, " ");
    }
    if (tag.startsWith("space-")) {
      attributes.space = tag.replace("space-", "").replace(/-/g, " ");
    }
  }

  return attributes;
}

