export type FilterState = {
  atmosphere?: string;
  space?: string;
  form?: string;
  edition?: string;
  priceMin?: number;
  priceMax?: number;
};

export type FilterOption = {
  value: string;
  title: string;
  description?: string;
  keywords?: string;
  mood?: string;
  rooms?: string;
  size?: string;
  presence?: string;
  idealFor?: string;
  badge?: string;
  tag: string;
};

export type FilterConfig = {
  label: string;
  type: "single-select" | "range";
  options?: FilterOption[];
  min?: number;
  max?: number;
  currency?: string;
};

export const FILTER_CONFIG: Record<string, FilterConfig> = {
  atmosphere: {
    label: "Atmosphere",
    type: "single-select",
    options: [
      {
        value: "paris-montmartre",
        title: "Paris Montmartre",
        description: "Soft light through tall windows. Herringbone floors, muted tones. Plants that hold space quietly, like objects in an atelier.",
        keywords: "Künstlerisch, elegant, ruhig",
        mood: "Refined, contemplative, timeless",
        tag: "atmosphere-paris",
      },
      {
        value: "berlin-loft",
        title: "Berlin Loft",
        description: "Raw concrete meets clean lines. Industrial frames, high ceilings. Plants as architectural punctuation – bold forms in open space.",
        keywords: "Urban, roh, architektonisch",
        mood: "Minimal, graphic, intentional",
        tag: "atmosphere-berlin",
      },
      {
        value: "palermo-guesthouse",
        title: "Palermo Guesthouse",
        description: "Sun-bleached walls, terracotta warmth. Hand-glazed ceramics, woven textures. Plants that breathe with the Mediterranean rhythm.",
        keywords: "Mediterran, handwerklich, sonnig",
        mood: "Warm, tactile, lived-in",
        tag: "atmosphere-palermo",
      },
      {
        value: "rio-studio",
        title: "Rio de Janeiro Studio",
        description: "Color meets organic form. Curved lines, playful volumes. Plants that move – bold leaves, unexpected shapes, tropical energy contained.",
        keywords: "Tropisch, verspielt, modern-organisch",
        mood: "Dynamic, sensual, uninhibited",
        tag: "atmosphere-rio",
      },
      {
        value: "copenhagen-sharehouse",
        title: "Copenhagen Sharehouse",
        description: "Light wood, soft whites, collective calm. Open kitchens, shared tables. Plants as gentle companions – understated, reliable, always present.",
        keywords: "Nordisch, hell, sozial",
        mood: "Airy, balanced, quietly social",
        tag: "atmosphere-copenhagen",
      },
      {
        value: "tokyo-shibuya",
        title: "Tokyo Shibuya",
        description: "Precision in small spaces. Vertical lines, controlled volumes. Plants as living geometry – each leaf intentional, every angle considered.",
        keywords: "Modern, grafisch, dynamisch",
        mood: "Focused, efficient, refined",
        tag: "atmosphere-tokyo",
      },
      {
        value: "marrakech-hotel",
        title: "Hotel Marrakech",
        description: "Shadowed courtyards, earthy tones. Hand-carved wood, woven textiles. Plants rooted in stillness – sculptural silhouettes against aged walls.",
        keywords: "Handwerklich, ruhig, sinnlich",
        mood: "Meditative, grounded, timeless",
        tag: "atmosphere-marrakech",
      },
    ],
  },

  space: {
    label: "Space",
    type: "single-select",
    options: [
      {
        value: "live",
        title: "Live",
        description: "Where you rest, read, gather. Plants that soften edges and hold quiet space.",
        rooms: "Living room, lounge, reading nook",
        tag: "space-live",
      },
      {
        value: "dining",
        title: "Dining",
        description: "Shared tables, morning light. Plants that frame meals and conversations without interrupting.",
        rooms: "Dining room, kitchen, breakfast bar",
        tag: "space-dining",
      },
      {
        value: "rest",
        title: "Rest",
        description: "Private retreats. Plants that breathe with you – low maintenance, air-purifying, calming presence.",
        rooms: "Bedroom, bathroom, dressing room",
        tag: "space-rest",
      },
      {
        value: "create",
        title: "Create",
        description: "Focus without distraction. Plants with clean forms that anchor thought and encourage flow.",
        rooms: "Home office, studio, atelier",
        tag: "space-create",
      },
      {
        value: "entry",
        title: "Entry",
        description: "First impressions. Architectural plants that define transitions and welcome without words.",
        rooms: "Hallway, foyer, landing",
        tag: "space-entry",
      },
      {
        value: "outdoor",
        title: "Outdoor",
        description: "Thresholds between inside and out. Hardy plants that blur boundaries and extend living space.",
        rooms: "Terrace, balcony, courtyard",
        tag: "space-outdoor",
      },
    ],
  },

  form: {
    label: "Form",
    type: "single-select",
    options: [
      {
        value: "petite",
        title: "Petite",
        size: "Up to 90 cm",
        description: "Quiet companions. For surfaces, shelves, small corners. Present without demanding attention.",
        presence: "Subtle, intimate, adaptable",
        idealFor: "Side tables, windowsills, entryways",
        tag: "form-petite",
      },
      {
        value: "medium",
        title: "Medium",
        size: "90–150 cm",
        description: "Balanced presence. Neither backdrop nor center stage. Plants that complete a room without dominating it.",
        presence: "Harmonious, versatile, considered",
        idealFor: "Living rooms, dining areas, corners",
        tag: "form-medium",
      },
      {
        value: "grandeur",
        title: "Grandeur",
        size: "150–200 cm",
        description: "Architectural statements. For rooms with height and breath. Plants that anchor space and define volumes.",
        presence: "Commanding, sculptural, intentional",
        idealFor: "Lofts, high-ceiling rooms, statement corners",
        tag: "form-grandeur",
      },
    ],
  },

  edition: {
    label: "Edition",
    type: "single-select",
    options: [
      {
        value: "new-in",
        title: "New In",
        description: "Recently arrived. Fresh additions to the studio – plants we're introducing this season.",
        badge: "New",
        tag: "edition-new",
      },
      {
        value: "favourite",
        title: "Favourite",
        description: "The timeless ones. Bestsellers that have proven themselves in countless spaces. Reliable, enduring, always relevant.",
        badge: "Core",
        tag: "edition-favourite",
      },
      {
        value: "limited",
        title: "Limited",
        description: "Small quantities. Rare finds, special cultivars, or seasonal selections. Available while present.",
        badge: "Limited",
        tag: "edition-limited",
      },
      {
        value: "archive",
        title: "Archive",
        description: "Final pieces from past collections. Last opportunities before we move forward.",
        badge: "Archive",
        tag: "edition-archive",
      },
    ],
  },

  price: {
    label: "Price",
    type: "range",
    min: 50,
    max: 500,
    currency: "CHF",
  },
};

export const STUDIO_COLLECTIONS = [
  {
    value: "havanna-art-gallery",
    title: "Havanna Art Gallery",
    description: "Creative spaces where art and nature converge",
    mood: "Gallery walls, creative energy",
    tag: "collection-havanna",
  },
  {
    value: "tokyo-loft",
    title: "Tokyo Loft",
    description: "Urban minimalism meets botanical precision",
    mood: "Urban zen, minimal elegance",
    tag: "collection-tokyo",
  },
  {
    value: "casa-firenze",
    title: "Casa Firenze",
    description: "Tuscan warmth and Mediterranean light",
    mood: "Terracotta warmth, Italian heritage",
    tag: "collection-firenze",
  },
  {
    value: "classic",
    title: "Classic",
    description: "Timeless plants for enduring spaces",
    mood: "Heritage beauty, lasting appeal",
    tag: "collection-classic",
  },
  {
    value: "grandeur",
    title: "Grandeur",
    description: "Statement plants for dramatic spaces",
    mood: "Dramatic scale, architectural presence",
    tag: "collection-grandeur",
  },
  {
    value: "petite",
    title: "Petite",
    description: "Small plants with big personality",
    mood: "Intimate spaces, gentle presence",
    tag: "collection-petite",
  },
  {
    value: "oasis-05",
    title: "Oasis-05",
    description: "A curated selection of our most coveted plants",
    mood: "Curated excellence, signature style",
    tag: "collection-oasis",
  },
];

