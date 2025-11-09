"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Section = { title: string; content: string };

export default function Accordions({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
      {sections.map((s, idx) => {
        const isOpen = open === idx;
        return (
          <div key={s.title} className="py-5">
            <button
              className="w-full flex items-center justify-between"
              onClick={() => setOpen(isOpen ? null : idx)}
            >
              <span className="font-dmsans text-[11px] font-semibold uppercase tracking-[0.15em] text-black">{s.title}</span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`} />
            </button>
            <div
              className={`overflow-hidden transition-[max-height] duration-300 ease-out ${isOpen ? "max-h-[400px]" : "max-h-0"}`}
            >
              <div className="pt-5 font-dmsans text-[13px] leading-[1.7] text-black whitespace-pre-line">
                {s.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}


