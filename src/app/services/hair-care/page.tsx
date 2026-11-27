import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Droplets, Leaf, Sparkles } from "lucide-react";
import { getServiceBySlug } from "@/data/services";
import { ServiceBottomModules } from "@/components/services/ServiceBottomModules";
import { ServiceJsonLd } from "@/components/services/ServiceJsonLd";

const service = getServiceBySlug("hair-care")!;

export const metadata: Metadata = {
  title: "Hair Care â€“ Scalp & Density Wellness",
  description: service.summary,
};

export default function HairCarePage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <div>
      {/* 1. Asymmetric Portrait Hero with Hair Cycle Reality Card */}
      <section className="border-b border-[#E5EAE5] bg-[#FAFAF7]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E5EAE5] bg-white">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF1EB] px-3.5 py-1 text-xs font-semibold text-[#174D3A]">
              {service.eyebrow}
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#6B756E] sm:text-lg">
              {service.intro}
            </p>

            {/* Hair Cycle Timeline Callout */}
            <div className="mt-8 grid gap-4 rounded-2xl border border-[#E5EAE5] bg-white p-6 sm:grid-cols-3">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#174D3A]">
                  <Droplets className="h-4 w-4" aria-hidden="true" />
                  Weeks 1â€“4
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#202B25]">
                  Scalp Comfort
                </p>
                <p className="mt-1 text-xs text-[#6B756E]">
                  Reduced dryness, cleaner follicle feel, gentler washing.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#174D3A]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  Months 2â€“3
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#202B25]">
                  Reduced Breakage
                </p>
                <p className="mt-1 text-xs text-[#6B756E]">
                  Healthier strand resilience and steadier daily shedding cues.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#174D3A]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Months 4â€“6
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#202B25]">
                  Cycle Evaluation
                </p>
                <p className="mt-1 text-xs text-[#6B756E]">
                  Honest check-in aligned with natural follicle growth phases.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop?category=Hair+Care"
                className="inline-flex items-center gap-2 rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123D2E]"
              >
                Shop Hair &amp; Scalp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/blogs/understanding-stress-related-hair-shedding"
                className="inline-flex items-center rounded-full border border-[#E5EAE5] bg-white px-6 py-3 text-sm font-semibold text-[#202B25] hover:border-[#789B83]"
              >
                Read Shedding Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Internal + External Alignment Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#E5EAE5] bg-[#174D3A] p-8 text-[#FAFAF7]">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#789B83]">
              <Leaf className="h-4 w-4" aria-hidden="true" />
              External Scalp Care
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Clean follicles without harsh stripping
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#EAF1EB]/85">
              Heavy waxes and sulfates pull hair care in opposite directions.
              Our approach favors balanced cleansing, lightweight peptide drops,
              and low-tension styling.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.benefits.slice(0, 2).map((b) => (
                <div key={b.title} className="rounded-2xl bg-white/10 p-4">
                  <h3 className="text-sm font-semibold text-white">
                    {b.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#EAF1EB]/80">
                    {b.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#E5EAE5] bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
              Internal Foundations
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[#202B25]">
              Nutrition, iron stores, and stress recovery
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6B756E]">
              Topical products work best when paired with adequate dietary
              protein, clinician-reviewed iron/ferritin and vitamin D levels,
              and realistic expectations around shedding timelines.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.benefits.slice(2, 4).map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-4"
                >
                  <h3 className="text-sm font-semibold text-[#202B25]">
                    {b.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B756E]">
                    {b.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Structured Hair Offerings */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {service.offerings.map((o, idx) => (
            <div
              key={o.title}
              className="rounded-2xl border border-[#E5EAE5] bg-white p-6"
            >
              <span className="text-xs font-semibold text-[#789B83]">
                0{idx + 1} Â· {o.subtitle}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[#202B25]">
                {o.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#6B756E]">
                {o.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#174D3A]" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <ServiceBottomModules
        service={service}
        ctaTitle="Build a calm, root-focused scalp routine."
        ctaDescription="Explore lightweight peptide drops and botanical pre-wash oils formulated without heavy silicones."
      />
    </div>
    </>
  );
}
