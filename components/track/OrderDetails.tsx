"use client";

import Link from "next/link";
import OrderProgressBar from "./OrderProgressBar";

type OrderDetailsProps = {
  order: {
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
};

export default function OrderDetails({ order }: OrderDetailsProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "text-blue-600";
      case "processing":
        return "text-yellow-600";
      case "shipped":
        return "text-green-600";
      case "delivered":
        return "text-green-800";
      default:
        return "text-[#666]";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "✓";
      case "processing":
        return "📦";
      case "shipped":
        return "🚚";
      case "delivered":
        return "✅";
      default:
        return "⏳";
    }
  };

  return (
    <div className="bg-white border border-[#E5E5E5] p-8 mt-8">
      {/* Order Header */}
      <div className="border-b border-[#E5E5E5] pb-6 mb-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-4">
          <div>
            <h2 className="font-dmsans text-lg font-medium text-black mb-1">
              Order {order.number}
            </h2>
            <p className="font-dmsans text-[13px] text-[#666]">
              Placed on {new Date(order.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div className="text-left md:text-right">
            <div
              className={`font-dmsans text-[13px] font-medium ${getStatusColor(
                order.status
              )}`}
            >
              {getStatusIcon(order.status)} {order.status.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <OrderProgressBar status={order.status} />
      </div>

      {/* Shipping Info */}
      {order.tracking && (
        <div className="mb-6">
          <h3 className="font-dmsans text-[10px] uppercase tracking-[0.2em] text-[#666] mb-3">
            Shipping Information
          </h3>
          <div className="bg-[#F8F8F8] p-4 border border-[#E5E5E5]">
            <p className="font-dmsans text-[13px] font-medium mb-1 text-black">
              Tracking Number: {order.tracking.number}
            </p>
            <p className="font-dmsans text-[13px] text-[#666] mb-3">
              Carrier: {order.tracking.carrier}
            </p>
            <a
              href={order.tracking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-dmsans text-[13px] text-black underline hover:no-underline transition-all"
            >
              Track with {order.tracking.carrier} →
            </a>
          </div>
        </div>
      )}

      {/* Order Items */}
      <div className="mb-6">
        <h3 className="font-dmsans text-[10px] uppercase tracking-[0.2em] text-[#666] mb-3">
          Order Items
        </h3>
        <div className="space-y-4">
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="flex gap-4 border-b border-[#E5E5E5] pb-4 last:border-b-0"
            >
              <div
                className="w-16 h-20 bg-[#F5F5F0] border border-[#E5E5E5] flex-shrink-0"
                style={{
                  backgroundImage: item.image ? `url(${item.image})` : undefined,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-dmsans text-[13px] font-medium mb-1 text-black">
                  {item.title}
                </h4>
                <p className="font-dmsans text-[13px] text-[#666] mb-1">
                  Quantity: {item.quantity}
                </p>
                <p className="font-dmsans text-[13px] font-medium text-black">
                  CHF {parseFloat(item.price).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Total */}
      <div className="border-t border-[#E5E5E5] pt-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="font-dmsans text-[11px] uppercase tracking-[0.15em] text-[#666]">
            Total
          </span>
          <span className="font-dmsans text-lg font-medium text-black">
            CHF {parseFloat(order.total).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="mb-6">
        <h3 className="font-dmsans text-[10px] uppercase tracking-[0.2em] text-[#666] mb-3">
          Shipping Address
        </h3>
        <div className="font-dmsans text-[13px] text-[#666] space-y-1">
          <p>{order.shipping.name}</p>
          <p>{order.shipping.address1}</p>
          {order.shipping.address2 && <p>{order.shipping.address2}</p>}
          <p>
            {order.shipping.city}, {order.shipping.zip}
          </p>
          <p>{order.shipping.country}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col md:flex-row gap-4 pt-6 border-t border-[#E5E5E5]">
        <button
          onClick={() => window.print()}
          className="flex-1 border border-[#E5E5E5] py-3 font-dmsans text-[12px] uppercase tracking-[0.15em] hover:bg-[#F8F8F8] transition-colors"
        >
          Print Order
        </button>
        <Link
          href="/pflanzen/all"
          className="flex-1 bg-black text-white py-3 font-dmsans text-[12px] uppercase tracking-[0.15em] text-center hover:opacity-90 transition-opacity"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

