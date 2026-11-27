import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Scale, Utensils } from "lucide-react";
import { getServiceBySlug } from "@/data/services";
import { WeightTrackSwitcher } from "@/components/services/WeightTrackSwitcher";
import { ServiceBottomModules } from "@/components/services/ServiceBottomModules";
import { ServiceJsonLd } from "@/components/services/ServiceJsonLd";

const service = getServiceBySlug("weight-management")!;

export const metadata: Metadata = {
  title: "Weight Loss & Gain â€“ Metabolic & Nutrition Support",
  description: service.summary,
};

export default function WeightManagementPage() {
  const roadmap = [
    {
      phase: "Weeks 1â€“2",
      title: "Baseline & Meal Rhythm",
      text: "Establish consistent meal timing, hydration cues, and protein anchors without extreme restriction.",
    },
    {
      phase: "Weeks 3â€“6",
      title: "Energy & Strength Alignment",
      text: "Pair nutrition composition with brisk walking and 2â€“3 weekly resistance sessions to protect lean tissue.",
    },
    {
      phase: "Weeks 7â€“12",
      title: "Steady Trend Review",
      text: "Evaluate energy, digestion, sleep, and gradual body composition trends with sustainable adjustments.",
    },
  ];

  return (
    <>
      <ServiceJsonLd service={service} />
      <div>
      {/* 1. Hero with Overlapping Nutrition Visual */}
      <section className="border-b border-[#E5EAE5] bg-[#FAFAF7]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF1EB] px-3.5 py-1 text-xs font-semibold text-[#174D3A]">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              {service.eyebrow}
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#6B756E] sm:text-lg">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop?category=Weight+Loss+%26+Gain"
                className="inline-flex items-center gap-2 rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123D2E]"
              >
                Shop Nutrition Essentials
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/blogs/protein-fiber-and-steady-energy-for-weight-goals"
                className="inline-flex items-center rounded-full border border-[#E5EAE5] bg-white px-6 py-3 text-sm font-semibold text-[#202B25] hover:border-[#789B83]"
              >
                Read Nutrition Guide
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#E5EAE5] bg-white">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex items-center gap-3 border-t border-[#E5EAE5] bg-white px-6 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF1EB] text-[#174D3A]">
                  <Utensils className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-xs leading-relaxed text-[#6B756E]">
                  <strong className="font-semibold text-[#202B25]">
                    No crash protocols:
                  </strong>{" "}
                  Designed around steady 0.5â€“1 lb weekly pacing, satiety, and
                  long-term metabolic health.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Dual-Goal Track Switcher */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <WeightTrackSwitcher />
      </section>

      {/* 3. 12-Week Pacing Roadmap */}
      <section className="border-y border-[#E5EAE5] bg-[#EAF1EB]/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
              Sustainable Pacing
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#202B25]">
              How progress builds over 12 weeks
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {roadmap.map((r) => (
              <div
                key={r.phase}
                className="rounded-2xl border border-[#E5EAE5] bg-white p-6"
              >
                <span className="inline-block rounded-full bg-[#EAF1EB] px-3 py-1 text-xs font-semibold text-[#174D3A]">
                  {r.phase}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[#202B25]">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B756E]">
                  {r.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-5"
              >
                <h3 className="text-sm font-semibold text-[#202B25]">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B756E]">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBottomModules
        service={service}
        ctaTitle="Nourish steady progress without extremes."
        ctaDescription="Pair balanced protein and prebiotic fiber essentials with realistic daily habits tailored to your body goals."
      />
    </div>
    </>
  );
}
