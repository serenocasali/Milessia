import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { shopifyFetch } from "@/lib/shopify";
import { CART_CREATE, CART_LINES_ADD } from "@/lib/shopify.queries";

const CART_COOKIE_NAME = "milessia_cart_id";

/**
 * Ensures a cart exists, creates one if needed
 * @returns Cart ID
 */
async function ensureCartId(): Promise<string> {
  const cookieStore = await cookies();
  let cartId = cookieStore.get(CART_COOKIE_NAME)?.value;

  if (!cartId) {
    // Create new cart
    const response = await shopifyFetch({
      query: CART_CREATE,
      variables: {
        input: {},
      },
    });

    if (!response.data?.cartCreate?.cart?.id) {
      const userErrors = response.data?.cartCreate?.userErrors || [];
      if (userErrors.length > 0) {
        throw new Error(`Cart creation failed: ${userErrors.map((e: any) => e.message).join(", ")}`);
      }
      throw new Error("Failed to create cart");
    }

    cartId = response.data.cartCreate.cart.id;

    if (!cartId) {
      throw new Error("Cart ID is missing after creation");
    }

    // Set cookie
    cookieStore.set(CART_COOKIE_NAME, cartId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
  }

  if (!cartId) {
    throw new Error("Cart ID is missing");
  }

  return cartId;
}

/**
 * POST /api/cart/lines
 * Adds a line item to the cart
 * Body: { variantId: string, quantity: number }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { variantId, quantity } = body;

    if (!variantId || typeof variantId !== "string") {
      return NextResponse.json(
        { error: "variantId is required and must be a string" },
        { status: 400 }
      );
    }

    if (!quantity || typeof quantity !== "number" || quantity < 1) {
      return NextResponse.json(
        { error: "quantity is required and must be a positive number" },
        { status: 400 }
      );
    }

    // Ensure cart exists
    const cartId = await ensureCartId();

    // Add line to cart
    const response = await shopifyFetch({
      query: CART_LINES_ADD,
      variables: {
        cartId,
        lines: [
          {
            merchandiseId: variantId,
            quantity,
          },
        ],
      },
    });

    if (!response.data?.cartLinesAdd) {
      return NextResponse.json(
        { error: "Failed to add item to cart" },
        { status: 500 }
      );
    }

    const { cart, userErrors } = response.data.cartLinesAdd;

    if (userErrors && userErrors.length > 0) {
      return NextResponse.json(
        { errors: userErrors },
        { status: 400 }
      );
    }

    if (!cart) {
      return NextResponse.json(
        { error: "Failed to add item to cart" },
        { status: 500 }
      );
    }

    return NextResponse.json({ cart });
  } catch (error) {
    console.error("Error adding line to cart:", error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to add item to cart" },
      { status: 500 }
    );
  }
}
