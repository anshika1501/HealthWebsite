import React from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { careQualityPillars } from "@/data/reviews";
import { ReviewFormClient } from "@/components/reviews/ReviewFormClient";

export const metadata: Metadata = {
  title: "Reviews & Quality Standards",
  description:
    "Transparent review policy and feedback submission—built without fabricated patient testimonials.",
};

export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF1EB] px-3.5 py-1 text-xs font-semibold text-[#174D3A]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Authentic Feedback Standard
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
          Honest reviews, zero fabricated quotes.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#6B756E] sm:text-lg">
          Trust in healthcare starts with truthfulness. Because this site uses a
          configurable placeholder brand prior to launch, we keep the review
          feed clean of invented testimonials while giving you a complete,
          ready-to-connect feedback system.
        </p>
      </div>

      {/* Quality Standards Cards */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {careQualityPillars.map((pillar) => (
          <div
            key={pillar.label}
            className="rounded-2xl border border-[#E5EAE5] bg-white p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
              {pillar.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-[#174D3A]">
              {pillar.value}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#6B756E]">
              {pillar.note}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <ReviewFormClient />
      </div>
    </div>
  );
}
