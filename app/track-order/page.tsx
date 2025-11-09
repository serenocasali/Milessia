"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import OrderDetails from "@/components/track/OrderDetails";

type Order = {
  id: string;
  number: string;
  status: string;
  createdAt: string;
  total: string;
  items: Array<{
    title: string;
    quantity: number;
    price: string;
    image: string;
  }>;
  shipping: {
    name: string;
    address1: string;
    address2?: string;
    city: string;
    zip: string;
    country: string;
  };
  tracking?: {
    number: string;
    carrier: string;
    url: string;
  } | null;
};

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  const handleTrackOrder = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const result = await lookupOrder(orderNumber, email);

      if (result.success) {
        setOrder(result.order);
      } else {
        setError("Order not found. Please check your order number and email.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white pt-[140px]">
      <div className="max-w-md mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="font-playfair text-xl tracking-wider font-light mb-6 inline-block hover:opacity-70 transition-opacity"
          >
            MILESSIA
          </Link>
          <h1 className="font-dmsans text-2xl md:text-3xl font-light tracking-wide mb-2 text-black">
            Track Your Order
          </h1>
          <p className="font-dmsans text-[13px] text-[#666]">
            Enter your order details below
          </p>
        </div>

        {/* Track Form */}
        {!order && (
          <div className="bg-white border border-[#E5E5E5] p-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-6 font-dmsans text-[13px]">
                {error}
              </div>
            )}

            <form onSubmit={handleTrackOrder} className="space-y-6">
              <div>
                <label className="block font-dmsans text-[10px] uppercase tracking-[0.2em] text-[#666] mb-2">
                  Order Number
                </label>
                <input
                  type="text"
                  placeholder="#MIL-2024-001234"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-[#E5E5E5] focus:border-black focus:outline-none font-dmsans text-[13px] transition-colors"
                />
              </div>

              <div>
                <label className="block font-dmsans text-[10px] uppercase tracking-[0.2em] text-[#666] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-[#E5E5E5] focus:border-black focus:outline-none font-dmsans text-[13px] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-4 font-dmsans text-[12px] uppercase tracking-[0.15em] hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? "TRACKING..." : "TRACK ORDER"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="font-dmsans text-[11px] text-[#999] mb-1">
                Don't have your order number?
              </p>
              <p className="font-dmsans text-[11px] text-[#666]">
                Check your email for order confirmation details
              </p>
            </div>
          </div>
        )}

        {/* Order Details */}
        {order && <OrderDetails order={order} />}
      </div>
    </div>
  );
}

// Order lookup function
async function lookupOrder(orderNumber: string, email: string) {
  try {
    const response = await fetch("/api/orders/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderNumber, email }),
    });

    return await response.json();
  } catch (error) {
    throw new Error("Failed to lookup order");
  }
}

