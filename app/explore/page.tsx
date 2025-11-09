import { getProducts } from "@/lib/products";
import HeroMoodImage from "@/components/shop/HeroMoodImage";
import MasonryGrid from "@/components/explore/MasonryGrid";
import DiscoveryFooter from "@/components/explore/DiscoveryFooter";
import type { Product } from "@/lib/shopify";

export default async function ExplorePage() {
  // Get all products
  const allProducts = await getProducts();
  
  // Shuffle products for random order on each visit
  const shuffledProducts = shuffleArray(allProducts);
  
  // Create content blocks (mix of products, moods, text)
  const contentBlocks = createContentBlocks(shuffledProducts);

  return (
    <div className="min-h-screen bg-white pt-[140px]">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900"
          style={{
            backgroundImage: "linear-gradient(180deg, #2A2A2A 0%, #1A1A1A 100%)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-white z-10">
          <div className="text-center max-w-2xl px-6">
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-light tracking-wide mb-6">
              Explore
            </h1>
            <p className="font-dmsans text-base md:text-lg leading-relaxed opacity-90 max-w-xl mx-auto">
              No filters, no boundaries. Just beautiful plants and the stories they tell in space.
            </p>
          </div>
        </div>
      </section>
      
      {/* Intro Text */}
      <section className="py-16 md:py-20 px-6 text-center max-w-3xl mx-auto border-b border-[#E5E5E5]">
        <p className="font-dmsans text-sm md:text-base leading-relaxed text-[#666]">
          Every visit, a new discovery. Products appear randomly, inviting you to explore without agenda. Let curiosity guide you through our studio.
        </p>
      </section>
      
      {/* Masonry Grid */}
      <section className="py-12">
        <MasonryGrid blocks={contentBlocks} />
      </section>
      
      {/* Discovery Footer */}
      <DiscoveryFooter />
    </div>
  );
}

// Shuffle array (Fisher-Yates algorithm)
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Create content blocks (products + mood images + text)
function createContentBlocks(products: Product[]) {
  const blocks: Array<{
    type: "product" | "mood" | "text";
    data: any;
    size: "small" | "medium" | "large";
  }> = [];
  
  // Insert products
  products.forEach((product, idx) => {
    blocks.push({
      type: "product",
      data: product,
      size: getRandomSize(),
    });
    
    // Insert mood image every 6-8 products
    if ((idx + 1) % 7 === 0) {
      blocks.push({
        type: "mood",
        data: {
          image: getRandomMoodGradient(),
          caption: getRandomCaption(),
        },
        size: "large",
      });
    }
    
    // Insert text block every 10-12 products
    if ((idx + 1) % 11 === 0) {
      blocks.push({
        type: "text",
        data: {
          quote: getRandomQuote(),
        },
        size: "medium",
      });
    }
  });
  
  return blocks;
}

function getRandomSize(): "small" | "medium" | "large" {
  const random = Math.random();
  if (random < 0.6) return "small"; // 60% small
  if (random < 0.9) return "medium"; // 30% medium
  return "large"; // 10% large
}

function getRandomMoodGradient() {
  const gradients = [
    "linear-gradient(135deg, #2A2A2A 0%, #1A1A1A 100%)",
    "linear-gradient(135deg, #3A3A3A 0%, #2A2A2A 100%)",
    "linear-gradient(135deg, #4A4A4A 0%, #3A3A3A 100%)",
    "linear-gradient(135deg, #1A1A1A 0%, #0A0A0A 100%)",
  ];
  return gradients[Math.floor(Math.random() * gradients.length)];
}

function getRandomCaption(): string {
  const captions = [
    "Light through leaves",
    "Space that breathes",
    "Quiet presence",
    "Organic architecture",
    "Living sculpture",
    "Temporal beauty",
    "Silent companions",
  ];
  return captions[Math.floor(Math.random() * captions.length)];
}

function getRandomQuote(): { text: string; author: string | null } {
  const quotes = [
    {
      text: "Not decoration. Architecture.",
      author: "Milessia",
    },
    {
      text: "Plants define space rather than fill it.",
      author: null,
    },
    {
      text: "Every leaf, an intentional choice.",
      author: null,
    },
    {
      text: "Bringing the outside in, thoughtfully.",
      author: null,
    },
    {
      text: "In stillness, growth.",
      author: null,
    },
  ];
  return quotes[Math.floor(Math.random() * quotes.length)];
}

