import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CheckCircle2, ChevronLeft, Clock } from "lucide-react";
import { blogPosts, getBlogBySlug } from "@/data/blogs";
import { BlogCard } from "@/components/blog/BlogCard";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";
import { JsonLd } from "@/components/shared/JsonLd";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((b) => b.slug !== post.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${siteConfig.url}${post.image}`,
    datePublished: post.publishedLabel,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blogs` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${siteConfig.url}/blogs/${post.slug}` },
      ],
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B756E] hover:text-[#174D3A]"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        Back to Health Library
      </Link>

      {/* Header */}
      <header className="mt-6 max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-[#EAF1EB] px-3 py-1 font-semibold text-[#174D3A]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#6B756E]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readTime}
          </span>
          <span className="text-[#6B756E]">· {post.publishedLabel}</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#202B25] sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#6B756E]">
          {post.excerpt}
        </p>

        {/* Transparent Editorial Notice (no invented MD author names) */}
        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#E5EAE5] bg-white px-4 py-3 text-xs text-[#6B756E]">
          <BookOpen className="h-4 w-4 shrink-0 text-[#174D3A]" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#202B25]">
              Editorial Note:
            </strong>{" "}
            Educational article template. Assign your licensed medical reviewer
            and publish date prior to clinical launch.
          </span>
        </div>
      </header>

      {/* Main Content + Sidebar TOC */}
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="overflow-hidden rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB]">
            <img
              src={post.image}
              alt={post.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {/* Key Takeaways Box (Healthline style) */}
          <div className="rounded-2xl border border-[#789B83]/40 bg-[#EAF1EB]/60 p-6">
            <h2 className="text-base font-semibold text-[#174D3A]">
              Key Takeaways
            </h2>
            <ul className="mt-3 space-y-2.5">
              {post.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#202B25]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Sections */}
          <div className="space-y-10">
            {post.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24">
                <h2 className="text-2xl font-semibold text-[#202B25]">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-[#202B25]/90">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-[#E5EAE5] bg-white p-5 text-sm text-[#6B756E]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#174D3A]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <MedicalDisclaimer />
        </div>

        {/* Sticky Sidebar TOC + Service CTA */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-2xl border border-[#E5EAE5] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
                In This Guide
              </p>
              <nav aria-label="Table of contents" className="mt-3 space-y-2">
                {post.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-sm text-[#6B756E] transition-colors hover:bg-[#EAF1EB] hover:text-[#174D3A]"
                  >
                    {sec.heading}
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl bg-[#174D3A] p-6 text-[#FAFAF7]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
                Related Care Track
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Explore {post.category}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#EAF1EB]/85">
                See structured routines, FAQs, and curated essentials tailored
                to this topic.
              </p>
              <Link
                href={`/services/${post.serviceSlug}`}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FAFAF7] px-5 py-2.5 text-xs font-semibold text-[#174D3A] hover:bg-[#EAF1EB]"
              >
                Open Service Pathway
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Reading */}
      <section className="mt-20 border-t border-[#E5EAE5] pt-14">
        <h2 className="text-2xl font-semibold text-[#202B25]">
          More from the Health Library
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((b) => (
            <BlogCard key={b.slug} post={b} />
          ))}
        </div>
      </section>
    </article>
    </>
  );
}
