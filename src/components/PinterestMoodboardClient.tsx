"use client";
import { useEffect, useState, type ReactNode } from "react";

/**
 * Renders children erst NACH dem Client-Mount, um SSR/Hydration-Mismatches zu vermeiden.
 * Nutze das, um viewport-/random-abhängige Bereiche (Masonry, Gradients, etc.) zu kapseln.
 */
export default function PinterestMoodboardClient({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null; // alternativ Skeleton anzeigen
  return <>{children}</>;
}
