"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";

const categories = [
  "All",
  "Skin Care",
  "Health Care",
  "Hair Care",
  "Weight Loss & Gain",
  "Dental Care",
  "Fitness & Wellness",
] as const;

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState<string>(
    categories.includes(initialCategory as (typeof categories)[number])
      ? initialCategory
      : "All"
  );
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (
      paramCat &&
      categories.includes(paramCat as (typeof categories)[number])
    ) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch =
        selectedCategory === "All" || p.category === selectedCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, query, sortBy]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="rounded-3xl border border-[#E5EAE5] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B756E]"
              aria-hidden="true"
            />
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skin care, magnesium, protein, dental..."
              className="w-full rounded-full border border-[#E5EAE5] bg-[#FAFAF7] py-2.5 pl-11 pr-4 text-sm text-[#202B25] placeholder:text-[#6B756E] focus:border-[#174D3A] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal
              className="h-4 w-4 text-[#6B756E]"
              aria-hidden="true"
            />
            <label htmlFor="shop-sort" className="text-xs font-medium text-[#6B756E]">
              Sort:
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "featured" | "price-asc" | "price-desc"
                )
              }
              className="rounded-full border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2 text-xs font-semibold text-[#202B25] focus:border-[#174D3A] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E5EAE5] pt-4">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#174D3A] text-white"
                    : "border border-[#E5EAE5] bg-[#FAFAF7] text-[#202B25] hover:border-[#789B83] hover:bg-[#EAF1EB]/60"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-8 flex items-center justify-between text-sm text-[#6B756E]">
        <span>
          Showing <strong className="text-[#202B25]">{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "essential" : "essentials"}
        </span>
        {selectedCategory !== "All" && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="text-xs font-semibold text-[#174D3A] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#E5EAE5] bg-white p-12 text-center">
          <h2 className="text-lg font-semibold text-[#202B25]">
            No matching essentials found
          </h2>
          <p className="mt-2 text-sm text-[#6B756E]">
            Try clearing your search term or selecting All categories.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
