export interface ProductVariant {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category:
    | "Skin Care"
    | "Health Care"
    | "Hair Care"
    | "Weight Loss & Gain"
    | "Dental Care"
    | "Fitness & Wellness";
  serviceSlug: string;
  tagline: string;
  description: string;
  price: number;
  variants: ProductVariant[];
  image: string;
  imageAlt: string;
  badge?: string;
  keyIngredients: string[];
  howToUse: string[];
  highlights: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "prod-ceramide-cream",
    slug: "barrier-calm-ceramide-cream",
    name: "Barrier Calm Ceramide Cream",
    category: "Skin Care",
    serviceSlug: "skin-care",
    tagline: "Fragrance-free daily moisturizer for resilient skin comfort.",
    description:
      "A breathable, non-greasy daily cream formulated with multi-ceramides, squalane, and panthenol to replenish moisture and support a calm skin barrier.",
    price: 34,
    variants: [
      { label: "50 ml / 1.7 fl oz", price: 34 },
      { label: "100 ml / 3.4 fl oz", price: 56 },
    ],
    image: "/images/service-skincare.jpg",
    imageAlt: "Minimalist frosted skincare cream bottle on travertine stone",
    badge: "Daily Staple",
    keyIngredients: [
      "Ceramide NP, AP & EOP Complex",
      "Plant-Derived Squalane",
      "Panthenol (Pro-Vitamin B5)",
      "Colloidal Oat Extract",
    ],
    howToUse: [
      "Apply a pea-to-almond sized amount onto slightly damp skin morning and evening.",
      "Follow with broad-spectrum SPF 30+ during daytime routines.",
      "Patch test on the inner forearm before first full application.",
    ],
    highlights: [
      "Fragrance-free and essential-oil-free",
      "Non-comedogenic everyday finish",
      "Dermatologist-inspired gentle pH balance",
    ],
    inStock: true,
  },
  {
    id: "prod-niacinamide-serum",
    slug: "daily-niacinamide-clarity-serum",
    name: "Daily Niacinamide 5% Clarity Serum",
    category: "Skin Care",
    serviceSlug: "skin-care",
    tagline: "Balanced 5% niacinamide & zinc PCA for calm, even texture.",
    description:
      "Designed at an optimal 5% strength rather than overly concentrated formulas, helping visibly balance excess oil and refine tone without irritation.",
    price: 29,
    variants: [
      { label: "30 ml / 1.0 fl oz", price: 29 },
      { label: "60 ml Twin Pack", price: 52 },
    ],
    image: "/images/service-skincare.jpg",
    imageAlt: "Clean dropper serum bottle on warm stone pedestal",
    keyIngredients: [
      "Niacinamide (5%)",
      "Zinc PCA",
      "Hyaluronic Acid",
      "Allantoin",
    ],
    howToUse: [
      "Dispense 2–3 drops onto clean, dry skin before moisturizing.",
      "Suitable for morning or evening use alongside gentle cleansers.",
    ],
    highlights: [
      "Gentle 5% concentration suited for daily tolerance",
      "Lightweight water-gel absorption",
      "Pairs easily under sunscreen or moisturizer",
    ],
    inStock: true,
  },
  {
    id: "prod-magnesium-glycinate",
    slug: "daily-magnesium-glycinate-complex",
    name: "Magnesium Glycinate Evening Complex",
    category: "Health Care",
    serviceSlug: "health-care",
    tagline: "Chelated, gentle-on-stomach magnesium for calm evenings.",
    description:
      "Formulated with magnesium bisglycinate chelate—known for high bioavailability and digestive comfort—to support relaxation, muscle recovery, and daily mineral balance.",
    price: 32,
    variants: [
      { label: "60 Capsules (30-Day Supply)", price: 32 },
      { label: "120 Capsules (60-Day Supply)", price: 58 },
    ],
    image: "/images/service-skincare.jpg",
    imageAlt: "Matte forest green wellness supplement bottle",
    badge: "Popular",
    keyIngredients: [
      "Magnesium Bisglycinate Chelate (200 mg elemental)",
      "L-Theanine (100 mg)",
      "Plant Cellulose Capsule",
    ],
    howToUse: [
      "Take 2 capsules with water 30–60 minutes before bedtime, or as advised by your healthcare provider.",
      "Consult your clinician before use if pregnant, nursing, or taking prescription medications.",
    ],
    highlights: [
      "Gentle chelated form without harsh laxative effect",
      "Zero artificial dyes or synthetic fillers",
      "Third-party purity specification placeholder",
    ],
    inStock: true,
  },
  {
    id: "prod-omega3-softgels",
    slug: "omega-3-botanical-softgels",
    name: "Algal Omega-3 EPA + DHA Softgels",
    category: "Health Care",
    serviceSlug: "health-care",
    tagline: "Plant-sourced marine-free EPA and DHA for daily wellness.",
    description:
      "Sustainably fermented microalgae omega-3 fatty acids delivering clean EPA and DHA without fishy aftertaste or ocean contaminants.",
    price: 38,
    variants: [
      { label: "60 Softgels (30-Day)", price: 38 },
      { label: "120 Softgels (60-Day)", price: 68 },
    ],
    image: "/images/service-healthcare.jpg",
    imageAlt: "Clean wellness bottle in sunlit consultation room",
    keyIngredients: [
      "Microalgae Oil (Schizochytrium sp.)",
      "DHA (300 mg) & EPA (150 mg)",
      "Rosemary Antioxidant Extract",
    ],
    howToUse: [
      "Take 2 softgels daily alongside a meal containing dietary fat.",
      "Review dosage with a clinician if taking blood-thinning medications.",
    ],
    highlights: [
      "100% plant-derived & ocean-friendly",
      "Lemon-herb neutral finish",
      "Supports cardiovascular & cognitive nutrition",
    ],
    inStock: true,
  },
  {
    id: "prod-scalp-drops",
    slug: "peptide-scalp-density-drops",
    name: "Peptide Scalp Density Drops",
    category: "Hair Care",
    serviceSlug: "hair-care",
    tagline: "Water-light leave-in serum for scalp hydration and fullness.",
    description:
      "A non-greasy water-based scalp serum crafted with biomimetic peptides, caffeine, and niacinamide to nourish the follicle environment without weighing hair down.",
    price: 42,
    variants: [
      { label: "60 ml Dropper", price: 42 },
      { label: "2 x 60 ml Bundle", price: 76 },
    ],
    image: "/images/service-haircare.jpg",
    imageAlt: "Amber glass scalp serum bottle beside wooden comb",
    badge: "Bestseller",
    keyIngredients: [
      "Biotinoyl Tripeptide-1",
      "Caffeine Complex",
      "Niacinamide & Panthenol",
      "Green Tea Polyphenols",
    ],
    howToUse: [
      "Apply 1 full dropper directly along clean, parted scalp areas each evening.",
      "Massage gently with fingertips for 1–2 minutes; leave in overnight.",
    ],
    highlights: [
      "Absorbs cleanly without oily residue",
      "Suitable for color-treated and textured hair",
      "Silicone-free and alcohol-free base",
    ],
    inStock: true,
  },
  {
    id: "prod-rosemary-oil",
    slug: "botanical-rosemary-scalp-oil",
    name: "Botanical Rosemary & Jojoba Scalp Oil",
    category: "Hair Care",
    serviceSlug: "hair-care",
    tagline: "Pre-wash nourishing oil ritual for dry, tight scalps.",
    description:
      "Lightweight cold-pressed jojoba, meadowfoam, and diluted rosemary leaf oil formulated as a comforting pre-wash massage treatment.",
    price: 26,
    variants: [{ label: "50 ml Amber Glass", price: 26 }],
    image: "/images/service-haircare.jpg",
    imageAlt: "Amber botanical hair oil bottle on linen towel",
    keyIngredients: [
      "Organic Simmondsia Chinensis (Jojoba) Seed Oil",
      "Meadowfoam Seed Oil",
      "Rosemary Leaf Essential Oil (Balanced Dilution)",
      "Vitamin E (Tocopherol)",
    ],
    howToUse: [
      "Section hair and massage a few drops into the scalp 30–60 minutes before shampooing.",
      "Rinse thoroughly with a gentle sulfate-free cleanser.",
    ],
    highlights: [
      "Pre-diluted for comfortable scalp tolerance",
      "Softens dry flakes before washing",
      "Cold-pressed carrier oils",
    ],
    inStock: true,
  },
  {
    id: "prod-protein-blend",
    slug: "plant-protein-nourish-blend",
    name: "Clean Plant Protein & Greens Blend",
    category: "Weight Loss & Gain",
    serviceSlug: "weight-management",
    tagline: "24g complete protein per serving with zero artificial sweeteners.",
    description:
      "Smooth pea, pumpkin seed, and sprouted quinoa protein designed to support satiety during weight loss or convenient calorie building for healthy weight gain.",
    price: 46,
    variants: [
      { label: "Vanilla Bean (20 Servings)", price: 46 },
      { label: "Rich Cocoa (20 Servings)", price: 46 },
    ],
    image: "/images/service-weight.jpg",
    imageAlt: "Balanced healthy meal and protein nutrition setting",
    badge: "Clean Formula",
    keyIngredients: [
      "Organic Pea & Pumpkin Seed Protein Isolate",
      "Sprouted Quinoa Flour",
      "Digestive Enzyme Blend",
      "Organic Monk Fruit & Madagascar Vanilla",
    ],
    howToUse: [
      "Blend 1 scoop with 10–12 oz water, almond milk, or oat milk.",
      "For healthy weight gain, blend with banana, nut butter, and oats.",
    ],
    highlights: [
      "24g complete plant protein, 130 kcal base",
      "Zero sucralose, stevia bitterness, or gums",
      "Easy-mix smooth texture",
    ],
    inStock: true,
  },
  {
    id: "prod-fiber-powder",
    slug: "prebiotic-daily-fiber-powder",
    name: "Gentle Prebiotic Daily Fiber",
    category: "Weight Loss & Gain",
    serviceSlug: "weight-management",
    tagline: "Dissolves clear to support digestive rhythm and fullness.",
    description:
      "Partially hydrolyzed guar gum and acacia fiber that mix effortlessly into water, tea, or smoothies without grittiness or sudden bloating.",
    price: 28,
    variants: [{ label: "Unflavored (30 Servings)", price: 28 }],
    image: "/images/service-skincare.jpg",
    imageAlt: "Minimalist wellness jar on warm limestone pedestal",
    keyIngredients: [
      "Organic Acacia Senegal Fiber",
      "Sunfiber (Guar Fiber)",
    ],
    howToUse: [
      "Stir 1 scoop into 8 oz of water or morning beverage once daily.",
      "Increase water intake throughout the day as fiber intake rises.",
    ],
    highlights: [
      "Low-FODMAP friendly gentle tolerance",
      "Taste-free and dissolves completely",
      "Supports meal satiety & microbiome health",
    ],
    inStock: true,
  },
  {
    id: "prod-dental-paste",
    slug: "enamel-balance-botanical-toothpaste",
    name: "Enamel Balance Mineral Toothpaste",
    category: "Dental Care",
    serviceSlug: "dental-care",
    tagline: "Low-abrasion nano-hydroxyapatite & soothing mint daily paste.",
    description:
      "Formulated without SLS or harsh whitening grit to gently polish surface stains while supporting remineralization and calm gums.",
    price: 16,
    variants: [
      { label: "Single Tube (100 g)", price: 16 },
      { label: "Duo Pack (2 x 100 g)", price: 29 },
    ],
    image: "/images/service-skincare.jpg",
    imageAlt: "Minimalist toothpaste tube and matte sage tumbler",
    keyIngredients: [
      "10% Micro-Hydroxyapatite",
      "Xylitol",
      "Aloe Vera Leaf Juice",
      "Peppermint & Spearmint Oils",
    ],
    howToUse: [
      "Brush gently for 2 full minutes twice daily using a soft-bristle brush.",
      "Spit excess foam without rinsing with water immediately to let minerals linger.",
    ],
    highlights: [
      "SLS-free to avoid mouth irritation",
      "Low RDA abrasion score for enamel safety",
      "Crisp, mild botanical mint flavor",
    ],
    inStock: true,
  },
  {
    id: "prod-brush-kit",
    slug: "soft-bamboo-sonic-brush-heads",
    name: "Ultra-Soft Charcoal & Bamboo Brush Set",
    category: "Dental Care",
    serviceSlug: "dental-care",
    tagline: "Tapered ultra-soft bristles engineered for gum-line care.",
    description:
      "Four ergonomically balanced brushes featuring micro-tapered soft bristles designed to clean along the gum margin without enamel wear.",
    price: 18,
    variants: [{ label: "4-Brush Family Pack", price: 18 }],
    image: "/images/service-skincare.jpg",
    imageAlt: "Wooden toothbrush and ceramic cup on stone counter",
    keyIngredients: [
      "Sustainably Harvested Moso Bamboo Handle",
      "BPA-Free Soft Tapered Bristles",
    ],
    howToUse: [
      "Replace brush every 3 months or sooner if bristles flare.",
      "Store upright in a dry, ventilated holder between uses.",
    ],
    highlights: [
      "Ultra-soft 0.15 mm tapered tips",
      "Comfortable grip and clean storage",
      "Plastic-reduced packaging",
    ],
    inStock: true,
  },
  {
    id: "prod-electrolytes",
    slug: "electrolyte-recovery-mineral-packets",
    name: "Clean Citrus Electrolyte Hydration Packets",
    category: "Fitness & Wellness",
    serviceSlug: "fitness-and-wellness",
    tagline: "Balanced sodium, potassium & magnesium without excess sugar.",
    description:
      "Formulated for training sessions, hot weather, and morning hydration with crisp natural yuzu-lemon flavor and zero artificial dyes.",
    price: 30,
    variants: [
      { label: "20 Stick Packs", price: 30 },
      { label: "40 Stick Packs", price: 54 },
    ],
    image: "/images/hero-wellness.jpg",
    imageAlt: "Sunlit movement studio with yoga mat and recovery setting",
    badge: "Athlete Favorite",
    keyIngredients: [
      "Sea Salt Sodium (400 mg)",
      "Potassium Citrate (200 mg)",
      "Magnesium Malate (60 mg)",
      "Organic Lemon & Yuzu Extract",
    ],
    howToUse: [
      "Dissolve 1 packet in 16–20 oz cold water before, during, or after exercise.",
    ],
    highlights: [
      "No synthetic dyes or cane sugar overload",
      "Light, refreshing citrus profile",
      "Travel-ready single-serve sticks",
    ],
    inStock: true,
  },
  {
    id: "prod-calm-tea",
    slug: "herbal-evening-calm-magnesium-tea",
    name: "Evening Wind-Down Chamomile & L-Theanine Elixir",
    category: "Fitness & Wellness",
    serviceSlug: "fitness-and-wellness",
    tagline: "Warm caffeine-free botanical blend for post-workout recovery nights.",
    description:
      "Combines soothing chamomile flower, lemon balm, tart cherry, and L-theanine into a comforting evening drink mix.",
    price: 34,
    variants: [{ label: "28 Evening Servings", price: 34 }],
    image: "/images/service-skincare.jpg",
    imageAlt: "Minimalist wellness jar in natural daylight",
    keyIngredients: [
      "Organic Chamomile Flower Extract",
      "Lemon Balm Leaf",
      "Montmorency Tart Cherry",
      "L-Theanine",
    ],
    howToUse: [
      "Whisk 1 teaspoon into 8 oz warm water 45 minutes before sleep.",
    ],
    highlights: [
      "100% caffeine-free herbal unwind",
      "Pairs naturally with evening screen-off routines",
      "Subtle tart-floral taste",
    ],
    inStock: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (!category || category === "All") return products;
  return products.filter((product) => product.category === category);
}
