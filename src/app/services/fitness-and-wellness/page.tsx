import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, BatteryCharging, Moon, Repeat } from "lucide-react";
import { getServiceBySlug } from "@/data/services";
import { ServiceBottomModules } from "@/components/services/ServiceBottomModules";
import { ServiceJsonLd } from "@/components/services/ServiceJsonLd";

const service = getServiceBySlug("fitness-and-wellness")!;

export const metadata: Metadata = {
  title: "Fitness & Wellness â€“ Movement, Recovery & Sleep",
  description: service.summary,
};

export default function FitnessAndWellnessPage() {
  const weeklyPlan = [
    { day: "Mon", focus: "Full-Body Strength", detail: "35 min compound lifts + core" },
    { day: "Tue", focus: "Zone 2 Walk & Mobility", detail: "30 min brisk walk + hip release" },
    { day: "Wed", focus: "Active Recovery", detail: "Post-meal walks + 10 min stretch" },
    { day: "Thu", focus: "Full-Body Strength", detail: "35 min push, pull & hinge" },
    { day: "Fri", focus: "Desk Posture Reset", detail: "20 min thoracic & shoulder work" },
    { day: "Sat", focus: "Outdoor Endurance", detail: "45 min hike, cycle, or swim" },
    { day: "Sun", focus: "Rest & Sleep Anchor", detail: "Gentle walk + early wind-down" },
  ];

  return (
    <>
      <ServiceJsonLd service={service} />
      <div>
      {/* 1. Deep Forest Green Immersive Hero */}
      <section className="bg-[#174D3A] text-[#FAFAF7]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#EAF1EB]">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              {service.eyebrow}
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#EAF1EB]/85 sm:text-lg">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop?category=Fitness+%26+Wellness"
                className="inline-flex items-center gap-2 rounded-full bg-[#FAFAF7] px-6 py-3 text-sm font-semibold text-[#174D3A] hover:bg-[#EAF1EB]"
              >
                Shop Hydration &amp; Recovery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/blogs/sleep-hygiene-habits-that-support-recovery"
                className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Read Sleep Recovery Guide
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Weekly Movement & Recovery Rhythm */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
              Sample Weekly Cadence
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#202B25]">
              Seven-day movement &amp; recovery balance
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B756E]">
            <Repeat className="h-4 w-4 text-[#174D3A]" aria-hidden="true" />
            Flexible order to match your schedule
          </span>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {weeklyPlan.map((item) => (
            <div
              key={item.day}
              className="rounded-2xl border border-[#E5EAE5] bg-white p-4"
            >
              <span className="inline-block rounded-full bg-[#EAF1EB] px-2.5 py-0.5 text-xs font-bold text-[#174D3A]">
                {item.day}
              </span>
              <h3 className="mt-3 text-sm font-semibold text-[#202B25]">
                {item.focus}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B756E]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Recovery & Sleep Architecture Cards */}
      <section className="border-y border-[#E5EAE5] bg-[#EAF1EB]/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E5EAE5] bg-white p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#174D3A]">
                <BatteryCharging className="h-4 w-4" aria-hidden="true" />
                Physical Readiness
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {service.benefits.slice(0, 2).map((b) => (
                  <div key={b.title}>
                    <h3 className="text-base font-semibold text-[#202B25]">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#6B756E]">
                      {b.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#E5EAE5] bg-white p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#174D3A]">
                <Moon className="h-4 w-4" aria-hidden="true" />
                Nervous System &amp; Sleep
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {service.benefits.slice(2, 4).map((b) => (
                  <div key={b.title}>
                    <h3 className="text-base font-semibold text-[#202B25]">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#6B756E]">
                      {b.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {service.offerings.map((o) => (
              <div
                key={o.title}
                className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-6"
              >
                <p className="text-xs font-semibold text-[#789B83]">
                  {o.subtitle}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#202B25]">
                  {o.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#6B756E]">
                  {o.highlights.map((h) => (
                    <li key={h}>â€¢ {h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBottomModules
        service={service}
        ctaTitle="Support steady training and restorative sleep."
        ctaDescription="Explore clean mineral electrolytes and evening botanical blends designed to complement sustainable weekly movement."
      />
    </div>
    </>
  );
}
