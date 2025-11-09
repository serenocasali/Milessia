"use client";

import { useState } from "react";

export default function PromoCode() {
  const [showInput, setShowInput] = useState(false);
  const [code, setCode] = useState("");

  if (!showInput) {
    return (
      <div className="promo-code border-t border-[#E5E5E5] pt-6 mb-8">
        <button
          onClick={() => setShowInput(true)}
          className="font-dmsans text-[13px] text-black underline hover:no-underline transition-all"
        >
          Do you have a personal code?
        </button>
      </div>
    );
  }

  return (
    <div className="promo-code border-t border-[#E5E5E5] pt-6 mb-8">
      <div className="flex gap-3">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter code"
          className="flex-1 border border-[#E5E5E5] px-4 py-2 font-dmsans text-[13px] focus:outline-none focus:border-black transition-colors"
        />
        <button
          onClick={() => {
            // Handle promo code application
            setShowInput(false);
          }}
          className="px-6 py-2 border border-black font-dmsans text-[11px] uppercase tracking-[0.1em] hover:bg-black hover:text-white transition-colors"
        >
          Apply
        </button>
      </div>
    </div>
  );
}

