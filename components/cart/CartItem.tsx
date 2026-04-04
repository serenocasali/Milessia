"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { updateCartItem, removeFromCart } from "@/lib/cart";

type CartItemProps = {
  item: {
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
  };
};

export default function CartItem({ item }: CartItemProps) {
  const [quantity, setQuantity] = useState(item.quantity);
  const [isPending, startTransition] = useTransition();
  
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    setQuantity(newQuantity);
    
    startTransition(async () => {
      // Get cartId from localStorage (or context/cookies)
      if (typeof window !== "undefined") {
        const cartId = localStorage.getItem("cartId");
        if (cartId) {
          await updateCartItem(cartId, item.id, newQuantity);
          // Reload to reflect changes
          window.location.reload();
        }
      }
    });
  };
  
  const handleRemove = () => {
    startTransition(async () => {
      if (typeof window !== "undefined") {
        const cartId = localStorage.getItem("cartId");
        if (cartId) {
          await removeFromCart(cartId, item.id);
          // Refresh page to update cart
          window.location.reload();
        }
      }
    });
  };
  
  const imageSrc = item.image || "/placeholder.jpg";

  return (
    <div className="cart-item border-b border-[#E5E5E5] pb-8 last:border-b-0">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Product Image */}
        <div className="flex-shrink-0">
          <Link href={`/pflanzen/${item.title.toLowerCase().replace(/\s+/g, "-")}`}>
            <div
              className="w-[120px] h-[160px] bg-[#F5F5F0] border border-[#E5E5E5]"
              style={{
                backgroundImage: imageSrc ? `url(${imageSrc})` : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </Link>
        </div>
        
        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1 min-w-0">
              <Link
                href={`/pflanzen/${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="hover:opacity-70 transition-opacity"
              >
                <h3 className="font-dmsans text-lg uppercase tracking-[0.05em] font-medium mb-2 text-black">
                  {item.title}
                </h3>
              </Link>
              <p className="font-dmsans text-lg font-medium text-black">
                CHF {parseFloat(item.price).toFixed(2)}
              </p>
            </div>
          </div>
          
          {/* Product Attributes */}
          <div className="space-y-2 font-dmsans text-[13px] text-[#666] mb-6">
            {item.attributes?.form && (
              <p>
                Size: <span className="capitalize">{item.attributes.form}</span>
              </p>
            )}
            {item.attributes?.atmosphere && (
              <p>
                Atmosphere:{" "}
                <span className="capitalize">
                  {item.attributes.atmosphere.replace(/-/g, " ")}
                </span>
              </p>
            )}
            {item.attributes?.space && (
              <p>
                Space: <span className="capitalize">{item.attributes.space}</span>
              </p>
            )}
          </div>
          
          {/* Quantity Controls */}
          <div className="flex items-center gap-4 mb-6">
            <span className="font-dmsans text-[13px] text-black">Quantity:</span>
            <div className="flex items-center border border-[#E5E5E5]">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1 || isPending}
                className="px-3 py-2 hover:bg-[#F8F8F8] text-lg font-light disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                −
              </button>
              <span className="px-4 py-2 border-x border-[#E5E5E5] min-w-[60px] text-center font-dmsans text-[13px]">
                {quantity}
              </span>
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={isPending}
                className="px-3 py-2 hover:bg-[#F8F8F8] text-lg font-light disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                +
              </button>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-6 font-dmsans text-[11px] uppercase tracking-[0.05em]">
            <button
              className="text-[#666] hover:text-black underline transition-colors"
              disabled={isPending}
            >
              Save for later
            </button>
            <Link
              href={`/pflanzen/${item.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-[#666] hover:text-black underline transition-colors"
            >
              Edit
            </Link>
            <button
              onClick={handleRemove}
              disabled={isPending}
              className="text-[#666] hover:text-black underline transition-colors disabled:opacity-30"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

