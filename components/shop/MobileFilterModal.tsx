"use client";

import { useState, useEffect } from "react";
import { FILTER_CONFIG, type FilterState } from "@/lib/filters";
import { X, ChevronLeft } from "lucide-react";

type MobileFilterModalProps = {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  productCounts?: Record<string, number>;
  totalProducts?: number;
};

export default function MobileFilterModal({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  productCounts = {},
  totalProducts = 0,
}: MobileFilterModalProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    atmosphere: true,
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleFilterChange = (key: string, value: string | null) => {
    const newFilters = { ...filters };
    if (value === null || value === "") {
      delete newFilters[key as keyof FilterState];
    } else {
      (newFilters as any)[key] = value;
    }
    onFilterChange(newFilters);
  };

  const handlePriceChange = (min: number | undefined, max: number | undefined) => {
    onFilterChange({
      ...filters,
      priceMin: min,
      priceMax: max,
    });
  };

  const resetAll = () => {
    onFilterChange({});
  };

  const toggleSection = (key: string) => {
    setExpandedSections({ ...expandedSections, [key]: !expandedSections[key] });
  };

  const getActiveCount = () => {
    return Object.keys(filters).filter((k) => {
      const v = (filters as any)[k];
      return v !== undefined && v !== null && v !== "";
    }).length;
  };

  const renderSelectFilter = (key: string, config: any) => {
    const options = config.options || [];
    const selectedValue = (filters as any)[key];
    const isExpanded = expandedSections[key] ?? false;

    return (
      <div key={key} className="border-t border-[#E5E5E5] py-6">
        <button
          onClick={() => toggleSection(key)}
          className="w-full flex items-center justify-between mb-4"
        >
          <h3 className="font-dmsans text-[10px] font-semibold uppercase tracking-[0.2em] text-black">
            {config.label}
          </h3>
          <ChevronLeft
            size={16}
            className={`transition-transform duration-200 ${isExpanded ? "-rotate-90" : "rotate-90"}`}
          />
        </button>
        {isExpanded && (
          <div className="space-y-4">
            {options.map((option: any) => {
              const optionId = `${key}-${option.value}`;
              const isSelected = selectedValue === option.value;
              const count = productCounts[option.tag] ?? 0;

              return (
                <div key={option.value}>
                  <label
                    className="flex items-start gap-4 cursor-pointer min-h-[48px] py-2"
                    htmlFor={optionId}
                  >
                    <div className="relative flex-shrink-0 mt-1">
                      <input
                        type="radio"
                        id={optionId}
                        name={key}
                        value={option.value}
                        checked={isSelected}
                        onChange={(e) => handleFilterChange(key, e.target.checked ? option.value : null)}
                        className="sr-only"
                      />
                      <div
                        className={`w-[14px] h-[14px] rounded-full border border-black transition-all duration-200 flex items-center justify-center ${
                          isSelected ? "bg-black" : "bg-white"
                        }`}
                      >
                        {isSelected && (
                          <div className="w-[6px] h-[6px] rounded-full bg-white" />
                        )}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className={`font-dmsans text-[13px] leading-[1.6] ${
                            isSelected ? "font-medium text-black" : "text-black"
                          }`}
                        >
                          {option.title}
                        </span>
                        <span className="font-dmsans text-[11px] text-[#999] whitespace-nowrap">
                          ({count})
                        </span>
                      </div>
                      {option.description && (
                        <p className="font-dmsans text-[11px] leading-[1.7] text-[#666] mb-1">
                          {option.description}
                        </p>
                      )}
                      {option.mood && (
                        <p className="font-dmsans text-[11px] italic leading-[1.7] text-[#666]">
                          {option.mood}
                        </p>
                      )}
                    </div>
                  </label>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderPriceFilter = () => {
    const priceConfig = FILTER_CONFIG.price;
    const min = filters.priceMin ?? priceConfig.min!;
    const max = filters.priceMax ?? priceConfig.max!;
    const isExpanded = expandedSections.price ?? false;

    return (
      <div className="border-t border-[#E5E5E5] py-6">
        <button
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between mb-4"
        >
          <h3 className="font-dmsans text-[10px] font-semibold uppercase tracking-[0.2em] text-black">
            {priceConfig.label}
          </h3>
          <ChevronLeft
            size={16}
            className={`transition-transform duration-200 ${isExpanded ? "-rotate-90" : "rotate-90"}`}
          />
        </button>
        {isExpanded && (
          <div className="space-y-4">
            <div className="relative h-1 bg-[#E5E5E5] rounded-lg">
              <div
                className="absolute h-full bg-black rounded-lg"
                style={{
                  left: `${((min - priceConfig.min!) / (priceConfig.max! - priceConfig.min!)) * 100}%`,
                  width: `${((max - min) / (priceConfig.max! - priceConfig.min!)) * 100}%`,
                }}
              />
              <input
                type="range"
                min={priceConfig.min}
                max={priceConfig.max}
                value={min}
                onChange={(e) => {
                  const newMin = Number(e.target.value);
                  handlePriceChange(newMin <= max ? newMin : max, max);
                }}
                className="absolute top-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <input
                type="range"
                min={priceConfig.min}
                max={priceConfig.max}
                value={max}
                onChange={(e) => {
                  const newMax = Number(e.target.value);
                  handlePriceChange(min, newMax >= min ? newMax : min);
                }}
                className="absolute top-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#666]">
              <span>{priceConfig.currency} {min}</span>
              <span>{priceConfig.currency} {max}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-[2000] animate-in fade-in duration-300"
        onClick={onClose}
      />
      <div
        className="fixed inset-x-0 bottom-0 bg-white z-[2001] rounded-t-2xl shadow-2xl animate-in slide-in-from-bottom duration-400 ease-out max-h-[90vh] flex flex-col"
        style={{ animationDuration: "400ms" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E5E5]">
          <button onClick={onClose} className="p-2">
            <ChevronLeft size={20} className="text-black" />
          </button>
          <h2 className="font-dmsans text-[10px] font-semibold uppercase tracking-[0.2em] text-black">
            FILTER
          </h2>
          {getActiveCount() > 0 && (
            <button
              onClick={resetAll}
              className="font-dmsans text-[10px] uppercase tracking-[0.15em] text-[#666] hover:text-black transition-colors"
            >
              Reset
            </button>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6">
          <div className="space-y-0 py-4">
            {Object.entries(FILTER_CONFIG).map(([key, config]) => {
              if (config.type === "single-select") {
                return renderSelectFilter(key, config);
              } else if (config.type === "range" && key === "price") {
                return renderPriceFilter();
              }
              return null;
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#E5E5E5] px-6 py-4">
          <button
            onClick={onClose}
            className="w-full bg-black text-white uppercase text-[11px] tracking-[0.15em] py-4 transition-transform duration-200 hover:scale-[1.01]"
          >
            APPLY FILTERS ({totalProducts})
          </button>
        </div>
      </div>
    </>
  );
}

