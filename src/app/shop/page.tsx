import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";

export const metadata: Metadata = {
  title: "Shop — Curated Wellness & Care Essentials",
  description:
    "Browse daily essentials across Skin Care, Health Care, Hair Care, Weight Management, Dental Care, and Fitness & Wellness.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
          Wellness Apothecary
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
          Daily essentials with transparent labels.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#6B756E] sm:text-lg">
          Clean formulations and daily staples aligned with our six care tracks.
          Complimentary standard shipping on orders over $65.
        </p>
      </div>

      <div className="mt-10">
        <Suspense
          fallback={
            <div className="rounded-3xl border border-[#E5EAE5] bg-white p-8 text-sm text-[#6B756E]">
              Loading essentials catalog...
            </div>
          }
        >
          <ShopCatalogClient />
        </Suspense>
      </div>

      <div className="mt-16">
        <MedicalDisclaimer />
      </div>
    </div>
  );
}
