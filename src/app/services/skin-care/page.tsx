import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Moon, Sun, Shield } from "lucide-react";
import { getServiceBySlug } from "@/data/services";
import { ServiceBottomModules } from "@/components/services/ServiceBottomModules";
import { ServiceJsonLd } from "@/components/services/ServiceJsonLd";

const service = getServiceBySlug("skin-care")!;

export const metadata: Metadata = {
  title: "Skin Care – Dermatology & Barrier Wellness",
  description: service.summary,
};

export default function SkinCarePage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <div>
      {/* 1. Split Editorial Hero + Routine Snapshot Card */}
      <section className="border-b border-[#E5EAE5] bg-[#FAFAF7]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF1EB] px-3.5 py-1 text-xs font-semibold text-[#174D3A]">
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
                href="/shop?category=Skin+Care"
                className="inline-flex items-center gap-2 rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123D2E]"
              >
                Shop Skin Care
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-[#E5EAE5] bg-white px-6 py-3 text-sm font-semibold text-[#202B25] hover:border-[#789B83]"
              >
                Request Routine Guidance
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E5EAE5] bg-white">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="grid grid-cols-2 divide-x divide-[#E5EAE5] border-t border-[#E5EAE5] bg-[#FAFAF7] p-5">
                <div className="pr-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#174D3A]">
                    <Sun className="h-4 w-4" aria-hidden="true" />
                    Morning Focus
                  </div>
                  <p className="mt-1 text-sm text-[#6B756E]">
                    Gentle cleanse, barrier hydration &amp; broad-spectrum SPF
                  </p>
                </div>
                <div className="pl-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#174D3A]">
                    <Moon className="h-4 w-4" aria-hidden="true" />
                    Evening Focus
                  </div>
                  <p className="mt-1 text-sm text-[#6B756E]">
                    Remove sunscreen, paced targeted serum &amp; lipid repair
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Skin Concern Pathways Matrix */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
            Targeted Protocols
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#202B25]">
            Focused tracks by skin goal
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {service.offerings.map((offering) => (
            <div
              key={offering.title}
              className="rounded-2xl border border-[#E5EAE5] bg-white p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
                {offering.subtitle}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-[#202B25]">
                {offering.title}
              </h3>
              <ul className="mt-5 space-y-3 border-t border-[#E5EAE5] pt-5">
                {offering.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#6B756E]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Barrier Principles Strip */}
      <section className="border-y border-[#E5EAE5] bg-[#EAF1EB]/55">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#174D3A]">
            <Shield className="h-4 w-4" aria-hidden="true" />
            Core Dermatology Philosophy
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-[#E5EAE5] bg-white p-5"
              >
                <h3 className="text-base font-semibold text-[#202B25]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B756E]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBottomModules
        service={service}
        ctaTitle="Ready to simplify your daily skin routine?"
        ctaDescription="Browse our fragrance-free barrier essentials or connect with our care team for guidance on building a gentle AM/PM regimen."
      />
    </div>
    </>
  );
}
