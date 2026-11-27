export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceOffering {
  title: string;
  subtitle: string;
  highlights: string[];
}

export interface HealthcareService {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  headline: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  iconName:
    | "Sparkles"
    | "Stethoscope"
    | "Leaf"
    | "Scale"
    | "Smile"
    | "Activity";
  benefits: {
    title: string;
    description: string;
  }[];
  offerings: ServiceOffering[];
  faqs: ServiceFaq[];
  relatedBlogSlugs: string[];
  relatedProductSlugs: string[];
}

export const healthcareServices: HealthcareService[] = [
  {
    slug: "skin-care",
    href: "/services/skin-care",
    title: "Skin Care",
    shortTitle: "Skin Care",
    eyebrow: "Dermatology & Barrier Wellness",
    headline: "Measured, barrier-first skin care built around your daily rhythm.",
    summary:
      "Personalized routines focused on hydration, clarity, sun protection, and gentle active ingredients without overwhelming multi-step clutter.",
    intro:
      "Healthy skin responds best to consistency and restraint. Our Skin Care pathway pairs structured intake guidance with dermatologist-informed routines, helping you balance active treatments with foundational barrier repair.",
    image: "/images/service-skincare.jpg",
    imageAlt:
      "Minimalist frosted glass skincare serum and moisturizer bottles on warm travertine stone in soft morning light",
    iconName: "Sparkles",
    benefits: [
      {
        title: "Barrier-First Formulations",
        description:
          "Prioritizes ceramides, niacinamide, and gentle humectants before layering targeted actives.",
      },
      {
        title: "Simplified AM/PM Protocols",
        description:
          "Clear two-to-three-step morning and evening habits designed to be sustainable year-round.",
      },
      {
        title: "Seasonal Adjustments",
        description:
          "Guidance on adapting hydration and sun protection as humidity, UV exposure, and climate shift.",
      },
      {
        title: "Ingredient Transparency",
        description:
          "Plain-language explanations of active percentages, potential irritation, and pairing rules.",
      },
    ],
    offerings: [
      {
        title: "Clarity & Blemish Balance",
        subtitle: "Gentle exfoliation & oil regulation",
        highlights: [
          "Non-stripping amino acid cleanser",
          "2% salicylic or azelaic support guidance",
          "Oil-free barrier moisturizer",
        ],
      },
      {
        title: "Sensitivity & Barrier Repair",
        subtitle: "Soothing lipid replenishment",
        highlights: [
          "Fragrance-free ceramide complex",
          "Panthenol & centella calming hydration",
          "Mineral broad-spectrum SPF 30+",
        ],
      },
      {
        title: "Tone & Photoaging Support",
        subtitle: "Antioxidant & retinoid pacing",
        highlights: [
          "Stabilized vitamin C morning routine",
          "Gradual evening retinoid introduction",
          "Daily UV protection discipline",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does it take to evaluate a new skin routine?",
        answer:
          "Most topical routines need 6 to 12 weeks of consistent use to reflect natural skin turnover cycles. Introducing one new active at a time also helps identify sensitivity early.",
      },
      {
        question: "Can I combine exfoliating acids with retinoids?",
        answer:
          "Using strong exfoliants and retinoids in the same evening frequently compromises the moisture barrier. Alternating nights—or starting with lower frequencies—typically supports better tolerance.",
      },
      {
        question: "Are your skin care offerings a substitute for an in-person dermatologist?",
        answer:
          "No. For changing moles, severe cystic acne, sudden rashes, or persistent skin conditions, an in-person evaluation with a board-certified dermatologist is essential.",
      },
    ],
    relatedBlogSlugs: [
      "building-a-barrier-first-skincare-routine",
      "daily-sunscreen-habits-and-uv-protection",
    ],
    relatedProductSlugs: [
      "barrier-calm-ceramide-cream",
      "daily-niacinamide-clarity-serum",
    ],
  },
  {
    slug: "health-care",
    href: "/services/health-care",
    title: "Health Care",
    shortTitle: "Health Care",
    eyebrow: "Preventive Primary Care",
    headline: "Proactive primary care designed for unhurried conversations and clarity.",
    summary:
      "Preventive check-ins, lab review preparation, chronic habit support, and coordinated care navigation in one calm digital home.",
    intro:
      "Primary health care works best when it is proactive rather than rushed. We structure preventive screenings, biomarker tracking checklists, and everyday health planning so you feel prepared before every visit.",
    image: "/images/service-healthcare.jpg",
    imageAlt:
      "Calm sunlit primary care consultation space with warm oak desk, linen armchair, and stethoscope",
    iconName: "Stethoscope",
    benefits: [
      {
        title: "Preventive Screening Cadence",
        description:
          "Age- and goal-appropriate checkup reminders covering blood pressure, metabolic panels, and annual wellness.",
      },
      {
        title: "Unhurried Visit Preparation",
        description:
          "Structured symptom logs and question prompts so every clinician conversation stays focused.",
      },
      {
        title: "Whole-Person Context",
        description:
          "Connects sleep, stress, nutrition, and medication adherence instead of viewing symptoms in isolation.",
      },
      {
        title: "Clear Care Summaries",
        description:
          "Readable follow-up notes and next-step checklists without dense medical jargon.",
      },
    ],
    offerings: [
      {
        title: "Annual Preventive Baseline",
        subtitle: "Core wellness markers & screening guide",
        highlights: [
          "Comprehensive checkup preparation checklist",
          "Blood pressure & lipid tracking log",
          "Immunization & screening timeline",
        ],
      },
      {
        title: "Daily Micronutrient Support",
        subtitle: "Foundational nutrition gaps",
        highlights: [
          "Evidence-informed vitamin D & magnesium guidance",
          "Lab-first supplementation philosophy",
          "Medication & supplement interaction prompts",
        ],
      },
      {
        title: "Ongoing Care Navigation",
        subtitle: "Coordinating labs & specialist visits",
        highlights: [
          "Organized personal health timeline",
          "Specialist referral question guide",
          "Caregiver & family notes structure",
        ],
      },
    ],
    faqs: [
      {
        question: "Does this platform replace emergency or urgent medical care?",
        answer:
          "No. If you are experiencing a medical emergency such as chest pain, difficulty breathing, or sudden neurological symptoms, call local emergency services or go to the nearest emergency room immediately.",
      },
      {
        question: "How often should adults review baseline wellness markers?",
        answer:
          "Many adults review core preventive markers—such as blood pressure, fasting glucose or HbA1c, and lipids—annually, though your primary care clinician may recommend a different schedule based on personal history.",
      },
      {
        question: "Should I take daily supplements without checking lab levels?",
        answer:
          "Targeted supplementation is generally safest and most effective when guided by dietary intake and bloodwork reviewed with a licensed healthcare professional.",
      },
    ],
    relatedBlogSlugs: [
      "questions-to-bring-to-your-annual-wellness-visit",
      "understanding-common-preventive-blood-panels",
    ],
    relatedProductSlugs: [
      "daily-magnesium-glycinate-complex",
      "omega-3-botanical-softgels",
    ],
  },
  {
    slug: "hair-care",
    href: "/services/hair-care",
    title: "Hair Care",
    shortTitle: "Hair Care",
    eyebrow: "Scalp & Density Wellness",
    headline: "Root-to-tip scalp care grounded in patience and biological reality.",
    summary:
      "Targeted support for scalp microbiome balance, shedding resilience, and gentle structural nourishment without harsh detergents.",
    intro:
      "Hair vitality begins at the follicle and scalp environment. Our Hair Care track helps distinguish temporary stress shedding from long-term density concerns while pairing clean scalp formulations with nutritional context.",
    image: "/images/service-haircare.jpg",
    imageAlt:
      "Amber glass scalp serum dropper bottle and natural wooden comb on warm plaster surface",
    iconName: "Leaf",
    benefits: [
      {
        title: "Scalp Microbiome Respect",
        description:
          "Sulfate-free cleansing and pH-balanced hydration that keep follicles clear without drying the skin.",
      },
      {
        title: "Realistic Growth Timelines",
        description:
          "Honest 3-to-6-month tracking expectations aligned with natural anagen and telogen hair cycles.",
      },
      {
        title: "Internal & External Alignment",
        description:
          "Connects iron, protein, and stress markers with gentle topical care and mechanical protection.",
      },
      {
        title: "Low-Tension Styling Habits",
        description:
          "Practical guidance on heat temperature limits, detangling, and reducing breakage.",
      },
    ],
    offerings: [
      {
        title: "Scalp Clarity & Exfoliation",
        subtitle: "Clearing buildup without irritation",
        highlights: [
          "Weekly gentle salicylic scalp prep",
          "Balanced botanical cleansing base",
          "Post-wash hydration mist",
        ],
      },
      {
        title: "Density & Root Support",
        subtitle: "Peptide & caffeine scalp serums",
        highlights: [
          "Lightweight non-greasy follicle serum",
          "2-minute nightly scalp massage protocol",
          "Monthly progress photo guide",
        ],
      },
      {
        title: "Nutritional Foundation",
        subtitle: "Protein & trace mineral awareness",
        highlights: [
          "Ferritin & vitamin D check prompts",
          "Balanced daily protein targets",
          "Stress-shedding recovery habits",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does hair care require several months before changes show?",
        answer:
          "Hair grows roughly half an inch per month, and follicles transition slowly between resting and growth phases. Consistent habits usually need 12 to 24 weeks to evaluate meaningfully.",
      },
      {
        question: "When should I consult a doctor about hair thinning?",
        answer:
          "Sudden patchy loss, scalp pain or scarring, rapid widening of your part, or shedding paired with fatigue or weight changes warrants an evaluation with a physician or dermatologist.",
      },
      {
        question: "How often should I wash my scalp?",
        answer:
          "Optimal frequency varies by oil production, sweat, and texture—ranging from every 1–2 days for oilier scalps to 1–2 times weekly for coarser or drier hair types.",
      },
    ],
    relatedBlogSlugs: [
      "scalp-health-basics-washing-buildup-and-balance",
      "understanding-stress-related-hair-shedding",
    ],
    relatedProductSlugs: [
      "peptide-scalp-density-drops",
      "botanical-rosemary-scalp-oil",
    ],
  },
  {
    slug: "weight-management",
    href: "/services/weight-management",
    title: "Weight Loss & Gain",
    shortTitle: "Weight Loss & Gain",
    eyebrow: "Metabolic & Nutrition Support",
    headline: "Sustainable weight loss or healthy gain—built around physiology, not extremes.",
    summary:
      "Structured nutrition habits, protein and fiber targets, metabolic awareness, and realistic pacing for both healthy weight loss and lean weight gain.",
    intro:
      "Whether your goal is steady fat loss without burnout or intentional lean mass and weight gain, sustainable progress relies on adequate protein, fiber, sleep, resistance training, and compassionate consistency.",
    image: "/images/service-weight.jpg",
    imageAlt:
      "Balanced nourishment bowl with greens, avocado, roasted vegetables, and seeds on ceramic stoneware",
    iconName: "Scale",
    benefits: [
      {
        title: "Dual-Goal Flexibility",
        description:
          "Dedicated frameworks for both gentle caloric deficit (loss) and nutrient-dense surplus (healthy gain).",
      },
      {
        title: "Muscle-Preserving Protein Focus",
        description:
          "Prioritizes satiety and lean tissue support across every meal structure.",
      },
      {
        title: "Non-Scale Progress Tracking",
        description:
          "Measures energy, waist trends, strength, digestion, and sleep alongside weight trends.",
      },
      {
        title: "No Crash Diets or Quick Fixes",
        description:
          "Avoids severe restriction, unverified fat burners, and unsustainable short-term cleanses.",
      },
    ],
    offerings: [
      {
        title: "Steady Fat Loss Pathway",
        subtitle: "Satiety-first meal composition",
        highlights: [
          "Moderate 300–400 kcal gentle deficit structure",
          "High-fiber & 25–35g protein meal templates",
          "Weekend flexibility & eating-out strategies",
        ],
      },
      {
        title: "Healthy Weight & Lean Gain",
        subtitle: "Nutrient-dense energy surplus",
        highlights: [
          "Digestible calorie-dense snack pairings",
          "Progressive resistance training alignment",
          "Appetite pacing & hydration timing",
        ],
      },
      {
        title: "Metabolic & Digestive Foundations",
        subtitle: "Blood sugar & gut comfort",
        highlights: [
          "Balanced glycemic meal sequencing",
          "Daily fiber & hydration checklists",
          "Clinician screening notes for thyroid/labs",
        ],
      },
    ],
    faqs: [
      {
        question: "What is a realistic weekly pace for weight loss or gain?",
        answer:
          "For many adults, a gradual pace of roughly 0.5 to 1 lb (0.25–0.5 kg) per week supports muscle retention, stable energy, and long-term adherence better than rapid swings.",
      },
      {
        question: "Why include both weight loss and weight gain in one program?",
        answer:
          "Healthy body composition works in both directions. Many people struggle with unintentional underweight status, low appetite, or rebuilding lean mass after illness or stress.",
      },
      {
        question: "Should I check with a clinician before changing my diet significantly?",
        answer:
          "Yes—especially if you manage diabetes, kidney conditions, eating disorder history, pregnancy, or take prescription medications affected by food timing or body weight.",
      },
    ],
    relatedBlogSlugs: [
      "protein-fiber-and-steady-energy-for-weight-goals",
      "healthy-weight-gain-with-nutrient-dense-meals",
    ],
    relatedProductSlugs: [
      "plant-protein-nourish-blend",
      "prebiotic-daily-fiber-powder",
    ],
  },
  {
    slug: "dental-care",
    href: "/services/dental-care",
    title: "Dental Care",
    shortTitle: "Dental Care",
    eyebrow: "Preventive Oral Hygiene",
    headline: "Quietly effective daily oral care for lasting enamel and gum comfort.",
    summary:
      "Evidence-informed brushing techniques, enamel remineralization support, sensitivity management, and preventive dental visit readiness.",
    intro:
      "Oral health shapes comfort, nutrition, and systemic wellness. Our Dental Care service focuses on gentle mechanical cleaning, pH recovery after meals, and non-abrasive enamel-friendly essentials.",
    image: "/images/service-skincare.jpg",
    imageAlt:
      "Minimalist bathroom counter with matte sage tumbler, wooden toothbrush, and clean oral care essentials",
    iconName: "Smile",
    benefits: [
      {
        title: "Enamel-Safe Formulations",
        description:
          "Low-abrasion daily pastes and hydroxyapatite or fluoride guidance without harsh whitening grit.",
      },
      {
        title: "Gum Line Precision",
        description:
          "Step-by-step gentle 45-degree brushing and interdental cleaning routines to reduce irritation.",
      },
      {
        title: "Acid & Sensitivity Timing",
        description:
          "Practical rules on waiting after coffee or citrus before brushing to protect softened enamel.",
      },
      {
        title: "Checkup Continuity",
        description:
          "Simple reminders and symptom logs to share with your dentist every six months.",
      },
    ],
    offerings: [
      {
        title: "Daily Remineralization Ritual",
        subtitle: "Morning & night enamel care",
        highlights: [
          "Soft-bristle low-pressure technique",
          "Alcohol-free pH-neutral mouth rinse",
          "Nightly interdental flossing sequence",
        ],
      },
      {
        title: "Sensitivity Relief Track",
        subtitle: "Calm response to cold & sweet triggers",
        highlights: [
          "Potassium nitrate & nano-hydroxyapatite guide",
          "Low-RDA paste selection",
          "Nighttime clenching awareness prompts",
        ],
      },
      {
        title: "Gentle Stain Prevention",
        subtitle: "Brightening without enamel wear",
        highlights: [
          "Post-coffee water rinse habit",
          "Non-peroxide surface polish guidance",
          "Professional cleaning prep checklist",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I brush immediately after drinking coffee or citrus juice?",
        answer:
          "It is generally safer to rinse with plain water right away and wait about 30 minutes before brushing, allowing saliva to neutralize acids and re-harden enamel.",
      },
      {
        question: "Is harder brushing better for removing plaque?",
        answer:
          "No. Soft bristles and light pressure angled toward the gum line remove plaque effectively while protecting gums from recession and enamel from abrasion.",
      },
      {
        question: "When should tooth sensitivity or bleeding gums be evaluated?",
        answer:
          "Persistent bleeding, localized throbbing pain, swelling, or sharp sensitivity lasting more than a week should be examined promptly by a licensed dentist.",
      },
    ],
    relatedBlogSlugs: [
      "why-gentle-brushing-beats-firm-pressure",
      "enamel-friendly-daily-habits-between-dental-visits",
    ],
    relatedProductSlugs: [
      "enamel-balance-botanical-toothpaste",
      "soft-bamboo-sonic-brush-heads",
    ],
  },
  {
    slug: "fitness-and-wellness",
    href: "/services/fitness-and-wellness",
    title: "Fitness & Wellness",
    shortTitle: "Fitness & Wellness",
    eyebrow: "Movement, Recovery & Sleep",
    headline: "Strength, mobility, and restorative recovery designed to fit real life.",
    summary:
      "Balanced weekly movement frameworks combining strength, Zone 2 cardio, joint mobility, and evening nervous-system wind-down.",
    intro:
      "Lasting physical capability comes from matching effort with recovery. Rather than all-or-nothing workout challenges, our Fitness & Wellness approach builds steady joint mobility, foundational strength, and deep sleep habits.",
    image: "/images/hero-wellness.jpg",
    imageAlt:
      "Sunlit movement studio with oak floor, sage cork yoga mat, and serene morning stretching",
    iconName: "Activity",
    benefits: [
      {
        title: "Joint-Friendly Progression",
        description:
          "Structured warmups and gradual load increases that respect tendons, posture, and work schedules.",
      },
      {
        title: "Balanced Weekly Rhythm",
        description:
          "Pairs 2–3 strength sessions with brisk walking, mobility snacks, and deliberate rest days.",
      },
      {
        title: "Sleep & Nervous System Care",
        description:
          "Evening light, caffeine cutoff, and breathing protocols that support overnight recovery.",
      },
      {
        title: "Desk-Worker Mobility",
        description:
          "10-minute hip, thoracic spine, and neck resets tailored for long seated workdays.",
      },
    ],
    offerings: [
      {
        title: "Foundational Strength & Mobility",
        subtitle: "3-day balanced weekly split",
        highlights: [
          "Push, pull, hinge, squat & carry essentials",
          "10-minute pre-session joint prep",
          "Beginner & intermediate scaling options",
        ],
      },
      {
        title: "Recovery & Sleep Architecture",
        subtitle: "Restorative evening rhythm",
        highlights: [
          "Consistent wake-time anchor",
          "Hydration & electrolyte replenishment",
          "5-minute down-regulation breathwork",
        ],
      },
      {
        title: "Daily Movement Snacks",
        subtitle: "Low-friction energy between meetings",
        highlights: [
          "Post-meal 10-minute walking habit",
          "Seated posture & wrist release drills",
          "Weekend outdoor Zone 2 pace guide",
        ],
      },
    ],
    faqs: [
      {
        question: "How much weekly movement do general health guidelines suggest?",
        answer:
          "Major public health guidelines generally recommend around 150 minutes of moderate-intensity aerobic activity plus two or more days of muscle-strengthening work per week, scaled to your current fitness level.",
      },
      {
        question: "Do I need intense daily workouts to improve energy?",
        answer:
          "Not at all. Overtraining without adequate sleep often drains energy. Mixing moderate strength sessions, brisk walking, and mobility work usually delivers steadier gains.",
      },
      {
        question: "When should I get medical clearance before starting an exercise routine?",
        answer:
          "Consult a physician beforehand if you have cardiovascular conditions, dizziness, recent surgery, uncontrolled blood pressure, or joint pain during basic movement.",
      },
    ],
    relatedBlogSlugs: [
      "building-a-sustainable-weekly-movement-routine",
      "sleep-hygiene-habits-that-support-recovery",
    ],
    relatedProductSlugs: [
      "electrolyte-recovery-mineral-packets",
      "herbal-evening-calm-magnesium-tea",
    ],
  },
];

export function getServiceBySlug(slug: string): HealthcareService | undefined {
  return healthcareServices.find((service) => service.slug === slug);
}
