"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { blogPosts } from "@/data/blogs";
import { BlogCard } from "@/components/blog/BlogCard";

const blogCategories = [
  "All",
  "Skin Care",
  "Health Care",
  "Hair Care",
  "Weight Loss & Gain",
  "Dental Care",
  "Fitness & Wellness",
] as const;

export function BlogsHubClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const featured = blogPosts[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const catOk =
        selectedCategory === "All" || post.category === selectedCategory;
      const textOk =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-12">
      {/* Featured Spotlight */}
      <article className="grid overflow-hidden rounded-3xl border border-[#E5EAE5] bg-white lg:grid-cols-12">
        <Link
          href={`/blogs/${featured.slug}`}
          className="block lg:col-span-6 bg-[#EAF1EB]"
        >
          <img
            src={featured.image}
            alt={featured.imageAlt}
            className="h-full min-h-[260px] w-full object-cover"
          />
        </Link>
        <div className="flex flex-col justify-center p-8 lg:col-span-6 lg:p-10">
          <div className="flex items-center gap-3 text-xs">
            <span className="rounded-full bg-[#EAF1EB] px-3 py-1 font-semibold text-[#174D3A]">
              Featured · {featured.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#6B756E]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {featured.readTime}
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-[#202B25] sm:text-3xl">
            <Link
              href={`/blogs/${featured.slug}`}
              className="hover:text-[#174D3A]"
            >
              {featured.title}
            </Link>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B756E] sm:text-base">
            {featured.excerpt}
          </p>
          <div className="mt-6">
            <Link
              href={`/blogs/${featured.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D3A] hover:underline"
            >
              Read full guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      {/* Filter + Search */}
      <div className="rounded-3xl border border-[#E5EAE5] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="blog-search" className="sr-only">
              Search health articles
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B756E]"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles on barrier skin care, sleep, labs..."
              className="w-full rounded-full border border-[#E5EAE5] bg-[#FAFAF7] py-2.5 pl-11 pr-4 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
            />
          </div>
          <p className="text-xs font-medium text-[#6B756E]">
            Showing {filtered.length} of {blogPosts.length} guides
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E5EAE5] pt-4">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#174D3A] text-white"
                  : "border border-[#E5EAE5] bg-[#FAFAF7] text-[#202B25] hover:border-[#789B83]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#E5EAE5] bg-white p-12 text-center">
          <p className="text-base font-semibold text-[#202B25]">
            No articles match your search
          </p>
          <p className="mt-1 text-sm text-[#6B756E]">
            Try another keyword or reset to All categories.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
