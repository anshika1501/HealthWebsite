"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const defaultVariant = product.variants[0];

  function handleQuickAdd() {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        variantLabel: defaultVariant.label,
        price: defaultVariant.price,
        image: product.image,
      },
      1
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E5EAE5] bg-white p-4 transition-all duration-200 hover:border-[#789B83] hover:shadow-sm">
      <div>
        <Link
          href={`/shop/${product.slug}`}
          className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-[#EAF1EB]/50"
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-[#FAFAF7]/95 px-2.5 py-1 text-[11px] font-semibold text-[#174D3A] shadow-xs">
              {product.badge}
            </span>
          )}
        </Link>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#789B83]">
              {product.category}
            </span>
            <span className="text-sm font-semibold text-[#202B25]">
              ${defaultVariant.price}
            </span>
          </div>
          <Link href={`/shop/${product.slug}`} className="mt-1 block">
            <h3 className="text-base font-semibold text-[#202B25] group-hover:text-[#174D3A]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1.5 text-sm leading-relaxed text-[#6B756E] line-clamp-2">
            {product.tagline}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-[#E5EAE5] pt-4">
        <button
          type="button"
          onClick={handleQuickAdd}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#174D3A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#123D2E] cursor-pointer"
        >
          {added ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Added to Bag
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add · ${defaultVariant.price}
            </>
          )}
        </button>
        <Link
          href={`/shop/${product.slug}`}
          className="inline-flex items-center justify-center rounded-full border border-[#E5EAE5] px-3.5 py-2.5 text-xs font-semibold text-[#202B25] transition-colors hover:border-[#789B83] hover:bg-[#EAF1EB]/50"
        >
          Details
        </Link>
      </div>
    </article>
  );
}
