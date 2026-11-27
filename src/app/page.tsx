import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { healthcareServices } from "@/data/services";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blogs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { ProductCard } from "@/components/shop/ProductCard";
import { BlogCard } from "@/components/blog/BlogCard";
import { NewsletterSection } from "@/components/shared/NewsletterSection";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";
import { JsonLd } from "@/components/shared/JsonLd";

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);
  const featuredBlogs = blogPosts.slice(0, 3);

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/shop?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.contact.email,
      contactType: "customer service",
    },
  };

  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={orgJsonLd} />
      <div>
      {/* Hero Section (One Medical warmth + clarity) */}
      <section className="relative overflow-hidden border-b border-[#E5EAE5] bg-[#FAFAF7]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5EAE5] bg-[#EAF1EB] px-3.5 py-1.5 text-xs font-semibold text-[#174D3A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Integrated Healthcare &amp; Everyday Wellness
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-[#202B25] sm:text-5xl lg:text-[54px]">
              Thoughtful healthcare designed for how life actually works.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6B756E] sm:text-lg">
              {siteConfig.name} brings six core care pathways, transparent daily
              essentials, and plain-language health education into one calm,
              easy-to-navigate destination.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#174D3A] px-7 py-3.5 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#123D2E]"
              >
                Explore Care Pathways
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-full border border-[#E5EAE5] bg-white px-7 py-3.5 text-sm font-semibold text-[#202B25] transition-colors hover:border-[#789B83] hover:bg-[#EAF1EB]/50"
              >
                Browse Daily Essentials
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E5EAE5] pt-6">
              <div>
                <p className="text-lg font-semibold text-[#174D3A]">6 Tracks</p>
                <p className="text-xs text-[#6B756E]">
                  Dedicated care guides
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold text-[#174D3A]">12 Guides</p>
                <p className="text-xs text-[#6B756E]">
                  Editorial wellness library
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold text-[#174D3A]">Clean Labels</p>
                <p className="text-xs text-[#6B756E]">
                  Full ingredient clarity
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB] shadow-sm">
              <img
                src="/images/hero-wellness.jpg"
                alt="Warm sunlit modern wellness lounge and consultation space"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-[#E5EAE5] bg-white/95 px-6 py-4 backdrop-blur-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#202B25]">
                    Calm, unhurried care built around daily consistency
                  </p>
                  <Link
                    href="/about"
                    className="text-xs font-semibold text-[#174D3A] hover:underline"
                  >
                    Our Care Philosophy →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Healthcare Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Healthcare Services"
          title="Six focused pathways for whole-person wellness."
          description="Explore dedicated guides covering skin, preventive primary care, scalp health, weight management, oral care, and daily movement."
          actionLabel="View All Services"
          actionHref="/services"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {healthcareServices.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5EAE5] bg-white p-6 transition-all duration-200 hover:border-[#789B83] hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF1EB] text-[#174D3A] transition-colors group-hover:bg-[#174D3A] group-hover:text-white">
                    <ServiceIcon name={service.iconName} />
                  </span>
                  <span className="text-xs font-medium text-[#789B83]">
                    {service.eyebrow}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[#202B25] group-hover:text-[#174D3A]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B756E]">
                  {service.summary}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-[#174D3A]">
                <span>Explore {service.shortTitle}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Brand Introduction & Why Choose Us */}
      <section className="border-y border-[#E5EAE5] bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB]">
              <img
                src="/images/service-healthcare.jpg"
                alt="Modern consultation desk with notebook and stethoscope in soft daylight"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
              Why {siteConfig.name}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#202B25] sm:text-4xl">
              Clear guidance without hype, clutter, or guesswork.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6B756E]">
              Most people juggle fragmented clinics, overwhelming supplement
              aisles, and contradictory online advice. This platform is
              structured to connect calm care pathways, thoughtfully formulated
              essentials, and readable education in one cohesive experience.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-5">
                <ShieldCheck className="h-5 w-5 text-[#174D3A]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-[#202B25]">
                  Honest Ingredient Standards
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B756E]">
                  Plain-language active disclosures, realistic usage timelines,
                  and zero miracle promises.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-5">
                <HeartHandshake className="h-5 w-5 text-[#174D3A]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-[#202B25]">
                  Whole-Routine Coherence
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B756E]">
                  Sleep, nutrition, topical care, and movement treated as
                  connected habits rather than isolated fixes.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-5">
                <BookOpen className="h-5 w-5 text-[#174D3A]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-[#202B25]">
                  Readable Health Education
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B756E]">
                  Structured takeaways and checklists written for clarity before
                  your next clinician appointment.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-5">
                <CheckCircle2 className="h-5 w-5 text-[#174D3A]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-[#202B25]">
                  Configurable Platform Ready
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B756E]">
                  Clean placeholder brand architecture ready for your clinical
                  team, verified reviews, and final identity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products (Hims & Hers clean product presentation) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Shop"
          title="Daily essentials formulated for gentle consistency."
          description="Thoughtful skin, mineral, scalp, and metabolic staples designed to complement steady daily habits."
          actionLabel="Shop All Essentials"
          actionHref="/shop"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Editorial Health Library (Healthline-inspired) */}
      <section className="border-t border-[#E5EAE5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Health Library"
            title="Plain-language guides built for everyday decisions."
            description="Browse structured articles with key takeaways covering skin barrier care, blood panels, nutrition, and sleep."
            actionLabel="Read All Articles"
            actionHref="/blogs"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredBlogs.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust-Building Standards & Disclaimer */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E5EAE5] bg-white p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
                Trust &amp; Transparency
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#202B25] sm:text-3xl">
                Built on honest expectations, never fabricated claims.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B756E] sm:text-base">
                We intentionally avoid invented doctor personas, synthetic
                patient quotes, and exaggerated timelines. Visit our{" "}
                <Link
                  href="/reviews"
                  className="font-semibold text-[#174D3A] underline"
                >
                  Reviews &amp; Standards page
                </Link>{" "}
                to see how real feedback will be verified and shared.
              </p>
            </div>
            <div className="lg:col-span-5">
              <MedicalDisclaimer />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <NewsletterSection />
      </section>

      {/* Final Strong CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#174D3A] px-6 py-14 text-center text-[#FAFAF7] sm:px-12">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Start with one small, sustainable shift today.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#EAF1EB]/85 sm:text-base">
            Choose a dedicated care pathway, build a simple product routine, or
            reach out with questions about our services.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAFAF7] px-7 py-3.5 text-sm font-semibold text-[#174D3A] transition-colors hover:bg-[#EAF1EB]"
            >
              Explore All 6 Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Contact Care Support
            </Link>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
