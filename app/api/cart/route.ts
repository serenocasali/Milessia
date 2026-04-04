import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { shopifyFetch } from "@/lib/shopify";
import { CART_CREATE, CART_QUERY } from "@/lib/shopify.queries";

const CART_COOKIE_NAME = "milessia_cart_id";

/**
 * GET /api/cart
 * Returns the current cart if cart ID exists in cookie
 */
export async function GET() {
  try {
    const cookieStore = await cookies();
    const cartId = cookieStore.get(CART_COOKIE_NAME)?.value;

    if (!cartId) {
      return NextResponse.json({ cart: null });
    }

    const response = await shopifyFetch({
      query: CART_QUERY,
      variables: { id: cartId },
    });

    if (!response.data || !response.data.cart) {
      // Cart not found, clear cookie
      cookieStore.delete(CART_COOKIE_NAME);
      return NextResponse.json({ cart: null });
    }

    return NextResponse.json({ cart: response.data.cart });
  } catch (error) {
    console.error("Error fetching cart:", error);
    return NextResponse.json(
      { error: "Failed to fetch cart" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/cart
 * Creates a new cart and sets the cart ID in a cookie
 */
export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    
    // Check if cart already exists
    const existingCartId = cookieStore.get(CART_COOKIE_NAME)?.value;
    if (existingCartId) {
      // Return existing cart
      const response = await shopifyFetch({
        query: CART_QUERY,
        variables: { id: existingCartId },
      });

      if (response.data?.cart) {
        return NextResponse.json({ cart: response.data.cart });
      }
    }

    // Create new cart
    const response = await shopifyFetch({
      query: CART_CREATE,
      variables: {
        input: {
          // Empty cart initially
        },
      },
    });

    if (!response.data?.cartCreate) {
      return NextResponse.json(
        { error: "Failed to create cart" },
        { status: 500 }
      );
    }

    const { cart, userErrors } = response.data.cartCreate;

    if (userErrors && userErrors.length > 0) {
      return NextResponse.json(
        { errors: userErrors },
        { status: 400 }
      );
    }

    if (!cart || !cart.id) {
      return NextResponse.json(
        { error: "Cart creation failed" },
        { status: 500 }
      );
    }

    // Set cookie with cart ID
    const responseObj = NextResponse.json({ cart });
    responseObj.cookies.set(CART_COOKIE_NAME, cart.id, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    return responseObj;
  } catch (error) {
    console.error("Error creating cart:", error);
    return NextResponse.json(
      { error: "Failed to create cart" },
      { status: 500 }
    );
  }
}
