import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HealthcareService } from "@/data/services";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blogs";
import { ProductCard } from "@/components/shop/ProductCard";
import { BlogCard } from "@/components/blog/BlogCard";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ServiceBottomModules({
  service,
  ctaTitle,
  ctaDescription,
}: {
  service: HealthcareService;
  ctaTitle: string;
  ctaDescription: string;
}) {
  const relatedProducts = products.filter((p) =>
    service.relatedProductSlugs.includes(p.slug)
  );
  const relatedBlogs = blogPosts.filter((b) =>
    service.relatedBlogSlugs.includes(b.slug)
  );

  return (
    <div className="space-y-20 pt-8">
      {/* Relevant Offerings / Products */}
      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Curated Essentials"
            title={`Products aligned with ${service.shortTitle}`}
            description="Gentle daily formulations selected to pair cleanly with this care track."
            actionLabel="Browse Full Shop"
            actionHref={`/shop?category=${encodeURIComponent(service.title)}`}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Frequently Asked Questions */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Questions & Answers"
          title={`${service.shortTitle} FAQs`}
          align="center"
        />
        <div className="mt-10">
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      {/* Related Blog Articles */}
      {relatedBlogs.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Health Library"
            title={`Related ${service.shortTitle} reading`}
            actionLabel="All Articles"
            actionHref="/blogs"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {relatedBlogs.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Disclaimer & Final CTA */}
      <section className="mx-auto max-w-7xl space-y-10 px-4 pb-20 sm:px-6 lg:px-8">
        <MedicalDisclaimer />

        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#174D3A] px-8 py-12 text-[#FAFAF7] lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              {ctaTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#EAF1EB]/85 sm:text-base">
              {ctaDescription}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAFAF7] px-6 py-3 text-sm font-semibold text-[#174D3A] transition-colors hover:bg-[#EAF1EB]"
            >
              Ask a Care Question
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Shop
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
