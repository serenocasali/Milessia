"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function DiscoveryFooter() {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 2000px
      setShow(window.scrollY > 2000);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  if (!show) return null;
  
  return (
    <div className="fixed bottom-6 right-4 md:bottom-8 md:right-8 bg-white border border-black p-4 md:p-6 shadow-lg max-w-[200px] md:max-w-xs z-50 animate-in fade-in slide-in-from-bottom duration-300">
      <p className="font-dmsans text-[10px] md:text-xs mb-3 md:mb-4 text-[#666]">
        Looking for something specific?
      </p>
      
      <div className="space-y-1 md:space-y-2">
        <Link
          href="/pflanzen/all?atmosphere=paris-montmartre"
          className="block font-dmsans text-[11px] md:text-sm hover:underline text-black"
        >
          Browse by Atmosphere →
        </Link>
        <Link
          href="/pflanzen/all?form=grandeur"
          className="block font-dmsans text-[11px] md:text-sm hover:underline text-black"
        >
          Browse by Form →
        </Link>
        <Link
          href="/pflanzen/all"
          className="block font-dmsans text-[11px] md:text-sm hover:underline text-black"
        >
          View All Plants →
        </Link>
      </div>
    </div>
  );
}

