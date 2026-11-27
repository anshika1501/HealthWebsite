"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Minus, Plus, ShieldCheck, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant = product.variants[selectedVariantIdx];

  function handleAddToCart() {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        variantLabel: activeVariant.label,
        price: activeVariant.price,
        image: product.image,
      },
      quantity
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      {/* Product Image */}
      <div className="lg:col-span-6">
        <div className="overflow-hidden rounded-3xl border border-[#E5EAE5] bg-white">
          <img
            src={product.image}
            alt={product.imageAlt}
            className="aspect-square w-full object-cover"
          />
        </div>
      </div>

      {/* Product Info & Purchase Controls */}
      <div className="lg:col-span-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#789B83]">
          <Link href={`/services/${product.serviceSlug}`} className="hover:underline">
            {product.category}
          </Link>
          {product.badge && (
            <>
              <span>·</span>
              <span className="rounded-full bg-[#EAF1EB] px-2.5 py-0.5 text-[#174D3A]">
                {product.badge}
              </span>
            </>
          )}
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#202B25] sm:text-4xl">
          {product.name}
        </h1>
        <p className="mt-2 text-lg font-semibold text-[#174D3A]">
          ${activeVariant.price.toFixed(2)}
        </p>
        <p className="mt-4 text-base leading-relaxed text-[#6B756E]">
          {product.description}
        </p>

        {/* Variant Selector */}
        <div className="mt-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#202B25]">
            Select Size / Option
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {product.variants.map((variant, idx) => {
              const active = idx === selectedVariantIdx;
              return (
                <button
                  key={variant.label}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-[#174D3A] bg-[#EAF1EB] text-[#174D3A]"
                      : "border-[#E5EAE5] bg-white text-[#202B25] hover:border-[#789B83]"
                  }`}
                >
                  {variant.label} · ${variant.price}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quantity & Add to Cart */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex h-12 items-center justify-between rounded-full border border-[#E5EAE5] bg-white px-2">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="p-2 text-[#202B25] hover:text-[#174D3A] cursor-pointer"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-8 text-center text-sm font-semibold text-[#202B25]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="p-2 text-[#202B25] hover:text-[#174D3A] cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#174D3A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#123D2E] cursor-pointer"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Added to Care Bag
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Add to Bag — ${(activeVariant.price * quantity).toFixed(2)}
              </>
            )}
          </button>
        </div>

        {/* Highlights */}
        <div className="mt-8 rounded-2xl border border-[#E5EAE5] bg-white p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#174D3A]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Formulation Highlights
          </div>
          <ul className="mt-3 space-y-2 text-sm text-[#6B756E]">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Key Ingredients & Usage */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-5">
            <h2 className="text-sm font-semibold text-[#202B25]">
              Key Ingredients
            </h2>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#6B756E]">
              {product.keyIngredients.map((ing) => (
                <li key={ing}>• {ing}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-5">
            <h2 className="text-sm font-semibold text-[#202B25]">How to Use</h2>
            <ol className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#6B756E]">
              {product.howToUse.map((step, i) => (
                <li key={step}>
                  {i + 1}. {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
