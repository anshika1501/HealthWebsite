import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { healthcareServices } from "@/data/services";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";
import { NewsletterSection } from "@/components/shared/NewsletterSection";

export const metadata: Metadata = {
  title: "Healthcare & Wellness Services",
  description:
    "Explore six focused care tracks: Skin Care, Health Care, Hair Care, Weight Loss & Gain, Dental Care, and Fitness & Wellness.",
};

export default function ServicesOverviewPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
          Care Pathways
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
          Six integrated healthcare &amp; wellness services.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#6B756E] sm:text-lg">
          Each service page combines clear educational structure, realistic
          expectations, curated essentials, and practical FAQs tailored to its
          domain.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {healthcareServices.map((service) => (
          <article
            key={service.slug}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5EAE5] bg-white transition-all duration-200 hover:border-[#789B83] hover:shadow-sm"
          >
            <div>
              <Link
                href={service.href}
                className="block aspect-[16/10] overflow-hidden bg-[#EAF1EB]"
              >
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF1EB] text-[#174D3A]">
                    <ServiceIcon name={service.iconName} className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
                    {service.eyebrow}
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-[#202B25]">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B756E]">
                  {service.summary}
                </p>
              </div>
            </div>

            <div className="border-t border-[#E5EAE5] px-6 py-4">
              <Link
                href={service.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D3A] hover:underline"
              >
                Open {service.title} Pathway
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16">
        <MedicalDisclaimer />
      </div>

      <div className="mt-16">
        <NewsletterSection />
      </div>
    </div>
  );
}
