"use client";

import { Filter, ChevronDown } from "lucide-react";
import type { FilterState } from "@/lib/filters";

type MobileFilterTriggerProps = {
  onOpen: () => void;
  filters: FilterState;
  productCount?: number;
};

export default function MobileFilterTrigger({ onOpen, filters, productCount = 0 }: MobileFilterTriggerProps) {
  const activeCount = Object.keys(filters).filter((k) => {
    const v = (filters as any)[k];
    return v !== undefined && v !== null && v !== "";
  }).length;

  return (
    <button
      onClick={onOpen}
      className="lg:hidden w-full flex items-center justify-between px-6 py-4 border-t border-b border-black bg-white"
    >
      <div className="flex items-center gap-3">
        <Filter size={16} className="text-black" />
        <span className="font-dmsans text-[10px] uppercase tracking-[0.2em] text-black">
          FILTER & SORT
        </span>
        {activeCount > 0 && (
          <span className="font-dmsans text-[10px] text-black bg-black text-white px-2 py-0.5 rounded-full">
            {activeCount}
          </span>
        )}
      </div>
      <ChevronDown size={16} className="text-black" />
    </button>
  );
}

