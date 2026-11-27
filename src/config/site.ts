export interface NavServiceItem {
  title: string;
  href: string;
  shortDesc: string;
  slug: string;
}

export const siteConfig = {
  /**
   * Temporary placeholder brand name.
   * Update this object to apply your final brand identity across the entire site.
   */
  name: "Sagefield Health",
  shortMark: "SF",
  placeholderNotice:
    "Placeholder Brand Concept \u2013 Replace with your finalized company name, clinical credentials, and contact details before launch.",
  tagline: "Thoughtful care, everyday wellness.",
  description:
    "An integrated healthcare and wellness platform uniting preventive care, personalized routines, curated daily essentials, and evidence-informed editorial guidance.",
  url: "https://example.com",
  contact: {
    email: "care@placeholder-health.example",
    phone: "(000) 555-0199 (Placeholder)",
    address: "100 Placeholder Wellness Way, Suite 200 (Demo Address)",
    hours: "Mon\u2013Fri: 8:00 AM \u2013 6:00 PM \u00b7 Sat: 9:00 AM \u2013 2:00 PM (Placeholder)",
  },
  socials: [
    { label: "Instagram (Placeholder)", href: "#social-instagram" },
    { label: "LinkedIn (Placeholder)", href: "#social-linkedin" },
    { label: "YouTube (Placeholder)", href: "#social-youtube" },
  ],
  servicesNav: [
    {
      title: "Skin Care",
      href: "/services/skin-care",
      slug: "skin-care",
      shortDesc: "Barrier-first dermatology routines & daily protection.",
    },
    {
      title: "Health Care",
      href: "/services/health-care",
      slug: "health-care",
      shortDesc: "Preventive primary care, labs & ongoing wellness planning.",
    },
    {
      title: "Hair Care",
      href: "/services/hair-care",
      slug: "hair-care",
      shortDesc: "Scalp vitality, density support & gentle daily care.",
    },
    {
      title: "Weight Loss & Gain",
      href: "/services/weight-management",
      slug: "weight-management",
      shortDesc: "Sustainable nutrition, metabolic balance & guided goals.",
    },
    {
      title: "Dental Care",
      href: "/services/dental-care",
      slug: "dental-care",
      shortDesc: "Enamel support, gum comfort & preventive oral habits.",
    },
    {
      title: "Fitness & Wellness",
      href: "/services/fitness-and-wellness",
      slug: "fitness-and-wellness",
      shortDesc: "Functional movement, recovery, sleep & stress resilience.",
    },
  ] satisfies NavServiceItem[],
  mainNav: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Blogs", href: "/blogs" },
    { label: "About Us", href: "/about" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
