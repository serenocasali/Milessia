"use client";

import Link from "next/link";

interface AnimatedButtonProps {
  href: string;
  primaryText: string;
  hoverText: string;
}

function AnimatedButton({
  href,
  primaryText,
  hoverText,
}: AnimatedButtonProps) {
  return (
    <Link href={href} className="animated-button-container">
      <div className="animated-button">
        <span className="button-text primary-text">{primaryText}</span>
        <span className="button-text hover-text">{hoverText}</span>
      </div>
    </Link>
  );
}

export default function LandingPageButtons() {
  return (
    <div className="landing-buttons flex flex-col sm:flex-row gap-4 justify-center items-center">
      <AnimatedButton
        href="/pflanzen/all"
        primaryText="SHOP PLANTS"
        hoverText="DISCOVER MORE"
      />

      <AnimatedButton
        href="/winter-25"
        primaryText="WINTER COLLECTION"
        hoverText="EXPLORE"
      />
    </div>
  );
}

