"use client";

import Link from "next/link";
import { redirectToCheckout } from "@/lib/cart";

type CheckoutButtonsProps = {
  itemCount: number;
};

export default function CheckoutButtons({ itemCount }: CheckoutButtonsProps) {
  const handleCheckout = async () => {
    if (typeof window !== "undefined") {
      const cartId = localStorage.getItem("cartId");
      if (cartId) {
        await redirectToCheckout(cartId);
      } else {
        // If no cart, redirect to all products
        window.location.href = "/pflanzen/all";
      }
    }
  };

  return (
    <div className="checkout-buttons flex flex-col md:flex-row gap-4">
      <button
        onClick={handleCheckout}
        className="flex-1 bg-black text-white text-center py-4 px-6 font-dmsans text-[12px] uppercase tracking-[0.15em] hover:opacity-90 transition-opacity"
      >
        Checkout ({itemCount})
      </button>
      
      <Link
        href="/pflanzen/all"
        className="flex-1 border border-black text-center py-4 px-6 font-dmsans text-[12px] uppercase tracking-[0.15em] hover:bg-black hover:text-white transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  );
}

