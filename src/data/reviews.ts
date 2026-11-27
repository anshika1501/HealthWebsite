export interface CareStandardMetric {
  label: string;
  value: string;
  note: string;
}

/**
 * Note on Reviews:
 * Per brand integrity guidelines, this project intentionally avoids fabricated
 * patient testimonials or invented star-rating counts. Instead, the Reviews page
 * provides transparent quality standards, sample layout states clearly marked as
 * awaiting verified feedback, and a live review submission experience.
 */
export const careQualityPillars: CareStandardMetric[] = [
  {
    label: "Care Pathway Coverage",
    value: "6 Core Tracks",
    note: "Skin, Primary Health, Hair, Weight Management, Dental, and Fitness & Wellness.",
  },
  {
    label: "Editorial Transparency",
    value: "Plain-Language",
    note: "Clear guidance without exaggerated promises or unverified claims.",
  },
  {
    label: "Feedback Status",
    value: "Pre-Launch Demo",
    note: "Verified customer reviews will appear here once real orders and visits are completed.",
  },
];

export const reviewCategories = [
  "Skin Care",
  "Health Care",
  "Hair Care",
  "Weight Loss & Gain",
  "Dental Care",
  "Fitness & Wellness",
  "Shop & Packaging",
] as const;
