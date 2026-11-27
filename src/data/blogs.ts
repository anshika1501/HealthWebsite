export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category:
    | "Skin Care"
    | "Health Care"
    | "Hair Care"
    | "Weight Loss & Gain"
    | "Dental Care"
    | "Fitness & Wellness";
  serviceSlug: string;
  readTime: string;
  publishedLabel: string;
  image: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-a-barrier-first-skincare-routine",
    title: "Why a Barrier-First Routine Beats Over-Exfoliating",
    excerpt:
      "How stripping cleansers and stacked active acids quietly undermine skin clarity—and how three gentle steps restore balance.",
    category: "Skin Care",
    serviceSlug: "skin-care",
    readTime: "5 min read",
    publishedLabel: "Editorial Guide",
    image: "/images/service-skincare.jpg",
    imageAlt: "Minimalist frosted skincare bottles on travertine stone",
    keyTakeaways: [
      "A compromised moisture barrier often mimics acne or excess oiliness with redness and tightness.",
      "Most daily routines succeed with just three pillars: mild cleanser, barrier moisturizer, and broad-spectrum SPF.",
      "Introduce one targeted active ingredient at a time and evaluate over 6 to 8 weeks.",
    ],
    sections: [
      {
        id: "what-the-barrier-does",
        heading: "What your skin barrier actually does",
        paragraphs: [
          "The outermost layer of skin—the stratum corneum—functions like mortar between bricks. Lipids including ceramides, cholesterol, and fatty acids hold hydration inside while keeping irritants and microbes out.",
          "When daily habits rely on foaming sulfates, frequent gritty scrubs, or overlapping exfoliating acids, those protective lipids deplete faster than the skin can replenish them.",
        ],
      },
      {
        id: "signs-of-overload",
        heading: "Quiet signs of routine overload",
        paragraphs: [
          "Barrier fatigue does not always start with obvious peeling. Often it shows up as stinging when applying plain moisturizer, persistent cheek redness, or an oily T-zone paired with tight dry patches.",
        ],
        bullets: [
          "Sudden sensitivity to products that previously felt comfortable",
          "Shiny, dehydrated texture that worsens after washing",
          "Small reactive bumps around the mouth or cheekbones",
        ],
      },
      {
        id: "the-three-step-reset",
        heading: "Resetting to three sustainable steps",
        paragraphs: [
          "Stepping back to a pH-balanced cleanser, a ceramide-rich moisturizer, and daily broad-spectrum sunscreen for two to four weeks gives skin space to calm down before reintroducing any targeted serum.",
        ],
      },
    ],
  },
  {
    slug: "daily-sunscreen-habits-and-uv-protection",
    title: "Daily Sunscreen Habits: Choosing Textures You Will Actually Wear",
    excerpt:
      "Consistent UV protection comes down to finish, proper application amount, and pairing mineral or hybrid filters with your morning routine.",
    category: "Skin Care",
    serviceSlug: "skin-care",
    readTime: "4 min read",
    publishedLabel: "Editorial Guide",
    image: "/images/service-skincare.jpg",
    imageAlt: "Clean apothecary skincare bottles in soft daylight",
    keyTakeaways: [
      "Broad-spectrum SPF 30 or higher protects against both UVB burning rays and UVA aging rays.",
      "UVA rays pass through clouds and standard window glass throughout the year.",
      "Comfortable texture matters more than chasing extreme SPF numbers you skip applying.",
    ],
    sections: [
      {
        id: "consistency-over-perfection",
        heading: "Consistency beats the highest label number",
        paragraphs: [
          "Dermatologists consistently emphasize that the best sunscreen is the one you apply generously every morning. If a heavy formula sits unused on your shelf, its protective rating cannot help you.",
        ],
      },
      {
        id: "how-much-to-apply",
        heading: "Getting coverage right without overthinking",
        paragraphs: [
          "Applying roughly two finger-lengths of sunscreen across the face, ears, and neck provides coverage closer to the labeled SPF value. Reapplying before extended midday outdoor walks keeps protection steady.",
        ],
      },
    ],
  },
  {
    slug: "questions-to-bring-to-your-annual-wellness-visit",
    title: "A Calm Checklist of Questions for Your Annual Primary Care Visit",
    excerpt:
      "Preparing a short written agenda turns a brief checkup into a clear, collaborative conversation about preventive health.",
    category: "Health Care",
    serviceSlug: "health-care",
    readTime: "6 min read",
    publishedLabel: "Preventive Care",
    image: "/images/service-healthcare.jpg",
    imageAlt: "Modern primary care consultation space with notebook and stethoscope",
    keyTakeaways: [
      "Bring your top two or three priorities written down so essential topics are covered early in the visit.",
      "List every daily supplement and over-the-counter product alongside prescription medications.",
      "Ask which preventive screenings make sense for your age, family history, and current lifestyle.",
    ],
    sections: [
      {
        id: "why-visit-prep-works",
        heading: "Why five minutes of prep transforms your appointment",
        paragraphs: [
          "It is easy to forget subtle sleep changes, recurring fatigue, or family history updates once you sit down in an exam room. Keeping a simple note on your phone during the weeks before an annual visit removes guesswork.",
        ],
      },
      {
        id: "core-questions",
        heading: "Helpful questions to keep on hand",
        paragraphs: [
          "Focus on actionable clarity rather than trying to research every possible diagnosis in advance.",
        ],
        bullets: [
          "Which preventive screenings or blood panels are recommended for me this year?",
          "Are any of my current supplements unnecessary or interacting with medications?",
          "What specific changes or trends should prompt a follow-up before next year?",
        ],
      },
    ],
  },
  {
    slug: "understanding-common-preventive-blood-panels",
    title: "Understanding Common Preventive Blood Panels Without the Jargon",
    excerpt:
      "A plain-language overview of lipids, HbA1c, vitamin D, and complete blood counts—and why context with your clinician matters.",
    category: "Health Care",
    serviceSlug: "health-care",
    readTime: "7 min read",
    publishedLabel: "Preventive Care",
    image: "/images/hero-wellness.jpg",
    imageAlt: "Warm sunlit consultation lounge with natural wood seating",
    keyTakeaways: [
      "Single lab numbers rarely tell the full story; trends over time matter just as much.",
      "Reference ranges reflect broad population intervals rather than individualized targets.",
      "Always review flagged results with a qualified clinician before starting new supplements.",
    ],
    sections: [
      {
        id: "reading-trends",
        heading: "Look at patterns, not isolated snapshots",
        paragraphs: [
          "Hydration status, recent intense workouts, sleep quality, and meal timing can all nudge lab markers slightly. Viewing annual results side by side helps you and your doctor spot meaningful shifts early.",
        ],
      },
      {
        id: "common-markers",
        heading: "Four foundational panels explained simply",
        paragraphs: [
          "Routine preventive checkups frequently include a Complete Blood Count (CBC), Comprehensive Metabolic Panel (CMP), Lipid Panel, and HbA1c for three-month average blood glucose context.",
        ],
      },
    ],
  },
  {
    slug: "scalp-health-basics-washing-buildup-and-balance",
    title: "Scalp Health Basics: Balancing Cleansing, Buildup, and Hydration",
    excerpt:
      "Treat your scalp like facial skin—cleanse thoroughly without stripping, avoid heavy residue near roots, and adjust to your hair texture.",
    category: "Hair Care",
    serviceSlug: "hair-care",
    readTime: "5 min read",
    publishedLabel: "Hair & Scalp",
    image: "/images/service-haircare.jpg",
    imageAlt: "Amber dropper bottle and wooden comb on linen",
    keyTakeaways: [
      "The scalp has dense oil glands and follicles that thrive when clean and balanced.",
      "Apply rich conditioners and styling creams from mid-length to ends rather than directly onto roots.",
      "Gentle fingertip massage improves wash effectiveness without scratching with fingernails.",
    ],
    sections: [
      {
        id: "scalp-as-skin",
        heading: "Your scalp is an extension of facial skin",
        paragraphs: [
          "Sweat, airborne dust, dry shampoo, and sebum accumulate at the follicle opening. Leaving heavy buildup unwashed for too long can trigger itching or flaking, while overly harsh shampoos leave the skin tight.",
        ],
      },
      {
        id: "washing-technique",
        heading: "Small shifts in how you wash",
        paragraphs: [
          "Emulsify a small amount of gentle shampoo in wet hands before applying directly to the scalp, focus on the root area for 60 seconds with finger pads, and rinse with lukewarm rather than scalding water.",
        ],
      },
    ],
  },
  {
    slug: "understanding-stress-related-hair-shedding",
    title: "Understanding Temporary Hair Shedding After Stress or Illness",
    excerpt:
      "Why increased shedding often shows up two to three months after a stressful life event—and when to seek a clinical check.",
    category: "Hair Care",
    serviceSlug: "hair-care",
    readTime: "5 min read",
    publishedLabel: "Hair & Scalp",
    image: "/images/service-haircare.jpg",
    imageAlt: "Calm scalp wellness routine tools in soft light",
    keyTakeaways: [
      "Telogen effluvium often lags behind illness, surgery, rapid weight shifts, or major stress by 8 to 12 weeks.",
      "Adequate dietary protein, iron stores, and sleep support normal follicle cycling.",
      "Patchy hair loss, scalp soreness, or prolonged shedding should be evaluated by a clinician.",
    ],
    sections: [
      {
        id: "the-lag-effect",
        heading: "Why shedding feels delayed",
        paragraphs: [
          "When the body experiences significant physical or emotional stress, more follicles can shift simultaneously into the resting (telogen) phase. Those hairs typically shed two to three months later as new growth begins underneath.",
        ],
      },
    ],
  },
  {
    slug: "protein-fiber-and-steady-energy-for-weight-goals",
    title: "Protein, Fiber, and Steady Energy: A Practical Weight Management Framework",
    excerpt:
      "Building meals around protein, colorful fiber, and healthy fats makes healthy weight loss sustainable without constant hunger.",
    category: "Weight Loss & Gain",
    serviceSlug: "weight-management",
    readTime: "6 min read",
    publishedLabel: "Metabolic Health",
    image: "/images/service-weight.jpg",
    imageAlt: "Balanced nutritious meal bowl on natural oak table",
    keyTakeaways: [
      "Pairing protein with soluble fiber slows digestion and supports comfortable fullness between meals.",
      "Moderate, steady calorie deficits preserve lean muscle mass far better than severe restriction.",
      "Sleep duration and daily walking meaningfully influence appetite hormones.",
    ],
    sections: [
      {
        id: "beyond-calorie-math",
        heading: "Why meal composition shapes hunger",
        paragraphs: [
          "Two meals with identical calories can produce completely different energy and appetite responses two hours later. Refined snacks spike and drop quickly, whereas protein plus fibrous vegetables steadies energy.",
        ],
      },
      {
        id: "sustainable-plate",
        heading: "The simple balanced plate check",
        paragraphs: [
          "Aim for a palm-sized or 25–35g anchor of protein, half the plate in non-starchy vegetables or leafy greens, a modest portion of slow-digesting whole carbohydrates, and a thumb-sized source of olive oil, avocado, or nuts.",
        ],
      },
    ],
  },
  {
    slug: "healthy-weight-gain-with-nutrient-dense-meals",
    title: "Healthy Weight Gain: Building Lean Mass Without Digestive Burnout",
    excerpt:
      "How to add nourishing calories gradually with liquid smoothies, healthy fats, and resistance training when appetite is low.",
    category: "Weight Loss & Gain",
    serviceSlug: "weight-management",
    readTime: "5 min read",
    publishedLabel: "Metabolic Health",
    image: "/images/service-weight.jpg",
    imageAlt: "Nutrient-dense healthy bowl in sunlit dining room",
    keyTakeaways: [
      "Healthy weight gain relies on a modest 250–400 kcal daily surplus paired with strength training.",
      "Liquid nourishment—smoothies with oats, nut butter, and clean protein—eases appetite bottlenecks.",
      "Unexplained unintentional weight loss should always be discussed with a doctor.",
    ],
    sections: [
      {
        id: "gentle-surplus",
        heading: "Why gentle calorie additions work better than force-feeding",
        paragraphs: [
          "Doubling portion sizes overnight often causes sluggishness and fullness. Adding an afternoon protein-rich smoothie or drizzling extra olive oil and seeds onto existing meals builds energy intake comfortably.",
        ],
      },
    ],
  },
  {
    slug: "why-gentle-brushing-beats-firm-pressure",
    title: "Why Gentle Brushing Beats Firm Pressure for Enamel & Gums",
    excerpt:
      "Scrubbing harder wears down enamel and irritates gums. Technique, soft bristles, and timing make the real difference.",
    category: "Dental Care",
    serviceSlug: "dental-care",
    readTime: "4 min read",
    publishedLabel: "Oral Wellness",
    image: "/images/service-skincare.jpg",
    imageAlt: "Minimalist oral care essentials on sunlit stone counter",
    keyTakeaways: [
      "Plaque is soft biofilm—it lifts away with light sweeping strokes, not heavy scrubbing.",
      "Holding the brush at a 45-degree angle toward the gum line cleans where buildup hides.",
      "Wait 30 minutes after acidic drinks before brushing to protect softened enamel.",
    ],
    sections: [
      {
        id: "enamel-is-finite",
        heading: "Protecting enamel you cannot regrow",
        paragraphs: [
          "Tooth enamel is remarkably hard yet thin, and once worn away by stiff bristles or gritty pastes it does not regenerate. Switching to soft tapered bristles and holding the brush lightly with fingertips protects the gum margin.",
        ],
      },
    ],
  },
  {
    slug: "enamel-friendly-daily-habits-between-dental-visits",
    title: "Five Enamel-Friendly Habits Between Dental Checkups",
    excerpt:
      "Simple shifts in hydration, snack spacing, and evening interdental care that keep teeth comfortable year-round.",
    category: "Dental Care",
    serviceSlug: "dental-care",
    readTime: "4 min read",
    publishedLabel: "Oral Wellness",
    image: "/images/service-skincare.jpg",
    imageAlt: "Sunlit dental care setup with ceramic cup and brush",
    keyTakeaways: [
      "Sipping plain water after coffee or tea helps clear acids and surface pigments promptly.",
      "Nighttime brushing and flossing matter most because saliva flow decreases during sleep.",
      "Consistent six-month cleanings catch subtle issues while they are easiest to address.",
    ],
    sections: [
      {
        id: "saliva-recovery",
        heading: "Give saliva time to buffer pH between snacks",
        paragraphs: [
          "Frequent grazing on sweet or acidic snacks keeps oral pH low for hours. Grouping snacks with meals and rinsing with water afterward gives saliva space to remineralize enamel naturally.",
        ],
      },
    ],
  },
  {
    slug: "building-a-sustainable-weekly-movement-routine",
    title: "Building a Weekly Movement Routine You Can Keep During Busy Weeks",
    excerpt:
      "Combining two strength days, brisk Zone 2 walks, and five-minute mobility breaks creates resilience without burnout.",
    category: "Fitness & Wellness",
    serviceSlug: "fitness-and-wellness",
    readTime: "6 min read",
    publishedLabel: "Movement & Recovery",
    image: "/images/hero-wellness.jpg",
    imageAlt: "Serene movement studio with cork yoga mat and morning light",
    keyTakeaways: [
      "Consistency across 50 weeks beats exhausting 14-day workout sprints.",
      "Two full-body strength sessions per week maintain joint stability and metabolic health.",
      "Short 10-minute walks after meals improve post-meal energy and glucose handling.",
    ],
    sections: [
      {
        id: "minimum-effective-week",
        heading: "Design for your average Tuesday, not your ideal vacation",
        paragraphs: [
          "The most reliable fitness routine survives heavy work weeks. Setting a baseline of two 35-minute strength sessions and daily walking keeps momentum intact when schedules tighten.",
        ],
      },
    ],
  },
  {
    slug: "sleep-hygiene-habits-that-support-recovery",
    title: "Evening Wind-Down Habits That Quietly Support Overnight Recovery",
    excerpt:
      "Morning daylight, caffeine timing, and a predictable 30-minute wind-down routine do more for sleep than complicated gadgets.",
    category: "Fitness & Wellness",
    serviceSlug: "fitness-and-wellness",
    readTime: "5 min read",
    publishedLabel: "Movement & Recovery",
    image: "/images/hero-wellness.jpg",
    imageAlt: "Calm sunlit studio room for recovery and stretching",
    keyTakeaways: [
      "Getting outdoor light within an hour of waking helps anchor circadian rhythm.",
      "Keeping caffeine earlier in the day preserves deeper slow-wave sleep at night.",
      "Consistent wake times stabilize sleep drive more effectively than forcing early bedtimes.",
    ],
    sections: [
      {
        id: "circadian-anchors",
        heading: "Start better sleep in the morning",
        paragraphs: [
          "Sleep quality is shaped hours before your head hits the pillow. Bright morning light exposure, daytime movement, and dimming overhead warm lights 45 minutes before bed help your nervous system shift smoothly into rest.",
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
