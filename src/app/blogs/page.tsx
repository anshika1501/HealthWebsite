import React from "react";
import type { Metadata } from "next";
import { BlogsHubClient } from "@/components/blog/BlogsHubClient";
import { NewsletterSection } from "@/components/shared/NewsletterSection";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";

export const metadata: Metadata = {
  title: "Blogs & Health Library",
  description:
    "Plain-language wellness guides covering skin care, preventive primary health, hair & scalp, weight management, dental care, and fitness.",
};

export default function BlogsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
          Health Library
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
          Editorial guides built for clarity.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#6B756E] sm:text-lg">
          Structured, easy-to-scan articles with practical key takeaways across
          all six wellness pathways.
        </p>
      </div>

      <div className="mt-12">
        <BlogsHubClient />
      </div>

      <div className="mt-16">
        <MedicalDisclaimer />
      </div>

      <div className="mt-12">
        <NewsletterSection />
      </div>
    </div>
  );
}
