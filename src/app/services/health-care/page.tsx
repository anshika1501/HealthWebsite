import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, ClipboardList, FileText, HeartPulse } from "lucide-react";
import { getServiceBySlug } from "@/data/services";
import { ServiceBottomModules } from "@/components/services/ServiceBottomModules";
import { ServiceJsonLd } from "@/components/services/ServiceJsonLd";

const service = getServiceBySlug("health-care")!;

export const metadata: Metadata = {
  title: "Health Care â€“ Preventive Primary Care",
  description: service.summary,
};

export default function HealthCarePage() {
  const timeline = [
    {
      step: "01",
      title: "Before Your Checkup",
      detail:
        "Organize recent symptoms, family history updates, current supplements, and your top three priorities.",
      icon: ClipboardList,
    },
    {
      step: "02",
      title: "Unhurried Consultation",
      detail:
        "Review preventive lab intervals, vital trends, sleep, and daily habits in contextâ€”not in isolation.",
      icon: HeartPulse,
    },
    {
      step: "03",
      title: "Clear Action Summary",
      detail:
        "Leave with readable next steps, follow-up timelines, and targeted nutrition or lifestyle adjustments.",
      icon: FileText,
    },
  ];

  return (
    <>
      <ServiceJsonLd service={service} />
      <div>
      {/* 1. Centered Editorial Hero Banner */}
      <section className="border-b border-[#E5EAE5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF1EB] px-3.5 py-1 text-xs font-semibold text-[#174D3A]">
              {service.eyebrow}
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#6B756E] sm:text-lg">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123D2E]"
              >
                Schedule Care Inquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/blogs/questions-to-bring-to-your-annual-wellness-visit"
                className="inline-flex items-center rounded-full border border-[#E5EAE5] bg-[#FAFAF7] px-6 py-3 text-sm font-semibold text-[#202B25] hover:border-[#789B83]"
              >
                Read Annual Visit Checklist
              </Link>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB]">
            <img
              src={service.image}
              alt={service.imageAlt}
              className="aspect-[21/9] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. 3-Step Preventive Care Timeline (One Medical Inspired) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
              How Care Flows
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#202B25]">
              A calmer primary care rhythm
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 text-sm text-[#6B756E]">
            <CalendarCheck className="h-4 w-4 text-[#174D3A]" aria-hidden="true" />
            Proactive annual &amp; ongoing check-ins
          </span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {timeline.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E5EAE5] bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#789B83]">
                    STEP {item.step}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF1EB] text-[#174D3A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[#202B25]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B756E]">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Preventive Pillars + Offerings Split */}
      <section className="border-y border-[#E5EAE5] bg-[#EAF1EB]/45">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
              Core Focus Areas
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#202B25]">
              What our Health Care pathway covers
            </h2>
            <div className="mt-6 space-y-4">
              {service.benefits.map((b) => (
                <div
                  key={b.title}
                  className="rounded-xl border border-[#E5EAE5] bg-white p-4"
                >
                  <h3 className="text-sm font-semibold text-[#202B25]">
                    {b.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#6B756E]">{b.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {service.offerings.map((offering) => (
              <div
                key={offering.title}
                className="rounded-2xl border border-[#E5EAE5] bg-white p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-[#202B25]">
                    {offering.title}
                  </h3>
                  <span className="text-xs font-medium text-[#789B83]">
                    {offering.subtitle}
                  </span>
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  {offering.highlights.map((h) => (
                    <div
                      key={h}
                      className="rounded-xl bg-[#FAFAF7] px-3.5 py-2.5 text-xs font-medium text-[#202B25]"
                    >
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBottomModules
        service={service}
        ctaTitle="Prepare calmly for your next wellness review."
        ctaDescription="Explore foundational daily supplements or reach out with questions about preventive health navigation."
      />
    </div>
    </>
  );
}
