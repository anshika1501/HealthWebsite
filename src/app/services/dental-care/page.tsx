import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Moon, ShieldCheck, Smile, Sun } from "lucide-react";
import { getServiceBySlug } from "@/data/services";
import { ServiceBottomModules } from "@/components/services/ServiceBottomModules";
import { ServiceJsonLd } from "@/components/services/ServiceJsonLd";

const service = getServiceBySlug("dental-care")!;

export const metadata: Metadata = {
  title: "Dental Care â€“ Preventive Oral Hygiene",
  description: service.summary,
};

export default function DentalCarePage() {
  return (
    <>
      <ServiceJsonLd service={service} />
      <div>
      {/* 1. Clean Horizontal Header + Side-by-Side Photo Frame */}
      <section className="border-b border-[#E5EAE5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF1EB] px-3.5 py-1 text-xs font-semibold text-[#174D3A]">
                <Smile className="h-3.5 w-3.5" aria-hidden="true" />
                {service.eyebrow}
              </span>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
                {service.headline}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6B756E] sm:text-lg">
                {service.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/shop?category=Dental+Care"
                  className="inline-flex items-center gap-2 rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123D2E]"
                >
                  Shop Oral Essentials
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/blogs/why-gentle-brushing-beats-firm-pressure"
                  className="inline-flex items-center rounded-full border border-[#E5EAE5] bg-[#FAFAF7] px-6 py-3 text-sm font-semibold text-[#202B25] hover:border-[#789B83]"
                >
                  Brushing Technique Guide
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Morning vs Evening Oral Ritual Cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
            Daily Protocol
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#202B25]">
            Two quiet moments, morning and night
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E5EAE5] bg-white p-8">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#174D3A]">
              <Sun className="h-5 w-5" aria-hidden="true" />
              Morning Enamel Prep
            </div>
            <ol className="mt-5 space-y-3 text-sm text-[#6B756E]">
              <li>
                <strong className="text-[#202B25]">1.</strong> Brush gently for
                two minutes before breakfast or wait 30 minutes after coffee.
              </li>
              <li>
                <strong className="text-[#202B25]">2.</strong> Use a soft
                tapered brush angled 45 degrees toward the gum line.
              </li>
              <li>
                <strong className="text-[#202B25]">3.</strong> Spit excess foam
                without vigorous rinsing so remineralizing minerals stay active.
              </li>
            </ol>
          </div>

          <div className="rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB]/60 p-8">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#174D3A]">
              <Moon className="h-5 w-5" aria-hidden="true" />
              Nighttime Protection (Most Critical)
            </div>
            <ol className="mt-5 space-y-3 text-sm text-[#6B756E]">
              <li>
                <strong className="text-[#202B25]">1.</strong> Clean between
                teeth with floss or interdental brushes before brushing.
              </li>
              <li>
                <strong className="text-[#202B25]">2.</strong> Brush with
                low-abrasion paste to clear daytime biofilm before sleep slows
                saliva flow.
              </li>
              <li>
                <strong className="text-[#202B25]">3.</strong> Keep plain water
                beside the bed; skip late-night acidic drinks.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 3. Enamel Rules & Offerings Strip */}
      <section className="border-y border-[#E5EAE5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-6"
              >
                <ShieldCheck className="h-5 w-5 text-[#174D3A]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-[#202B25]">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B756E]">
                  {b.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {service.offerings.map((o) => (
              <div
                key={o.title}
                className="rounded-2xl border border-[#E5EAE5] bg-white p-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#789B83]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {o.subtitle}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-[#202B25]">
                  {o.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#6B756E]">
                  {o.highlights.map((item) => (
                    <li key={item}>â€¢ {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceBottomModules
        service={service}
        ctaTitle="Upgrade your daily oral hygiene without harsh abrasion."
        ctaDescription="Explore SLS-free mineral toothpaste and ultra-soft tapered brushes built for long-term gum and enamel comfort."
      />
    </div>
    </>
  );
}
