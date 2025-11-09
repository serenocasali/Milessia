"use client";

import { X } from "lucide-react";
import { FILTER_CONFIG, type FilterState } from "@/lib/filters";

type ActiveFiltersProps = {
  filters: FilterState;
  onRemoveFilter: (key: string) => void;
  onClearAll: () => void;
};

export default function ActiveFilters({ filters, onRemoveFilter, onClearAll }: ActiveFiltersProps) {
  const activeFilters: Array<{ key: string; label: string; value: string }> = [];

  Object.entries(filters).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;

    const config = FILTER_CONFIG[key];
    if (!config) return;

    if (key === "priceMin" || key === "priceMax") {
      // Handle price separately
      if (filters.priceMin || filters.priceMax) {
        const existingPrice = activeFilters.find((f) => f.key === "price");
        if (!existingPrice) {
          const min = filters.priceMin ?? FILTER_CONFIG.price.min!;
          const max = filters.priceMax ?? FILTER_CONFIG.price.max!;
          activeFilters.push({
            key: "price",
            label: `${FILTER_CONFIG.price.currency} ${min}-${max}`,
            value: "price",
          });
        }
      }
      return;
    }

    if (config.type === "single-select" && config.options) {
      const option = config.options.find((opt) => opt.value === value);
      if (option) {
        activeFilters.push({
          key,
          label: option.title,
          value: option.value,
        });
      }
    }
  });

  if (activeFilters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-6">
      {activeFilters.map((filter) => (
        <button
          key={`${filter.key}-${filter.value}`}
          onClick={() => {
            if (filter.key === "price") {
              onRemoveFilter("priceMin");
              onRemoveFilter("priceMax");
            } else {
              onRemoveFilter(filter.key);
            }
          }}
          className="inline-flex items-center gap-2 px-[14px] py-2 bg-[#F8F8F8] border border-[#E5E5E5] rounded-full hover:opacity-70 transition-opacity group"
        >
          <span className="font-dmsans text-[11px] tracking-[0.05em] text-black">
            {filter.label}
          </span>
          <X size={12} className="text-black group-hover:opacity-50 transition-opacity" />
        </button>
      ))}
      {activeFilters.length > 1 && (
        <button
          onClick={onClearAll}
          className="font-dmsans text-[11px] text-[#666] hover:text-black underline transition-colors"
        >
          Clear all
        </button>
      )}
    </div>
  );
}

