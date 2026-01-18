import { getAllProducts } from "@/lib/shopify";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const products = await getAllProducts();

    return NextResponse.json({
      success: true,
      productCount: products.length,
      products: products.slice(0, 3),
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: String(error),
    });
  }
}
