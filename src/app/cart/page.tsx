"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const shippingCost = subtotal >= 65 || subtotal === 0 ? 0 : 6;
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const estimatedTotal = Math.max(0, subtotal - discount + shippingCost);

  function handlePromoSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "WELLNESS10") {
      setPromoApplied(true);
    } else {
      setPromoApplied(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5EAE5] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
            Care Bag
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-[#202B25] sm:text-4xl">
            Your Shopping Cart
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="self-start text-xs font-semibold text-[#6B756E] hover:text-[#202B25] cursor-pointer"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#E5EAE5] bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF1EB] text-[#174D3A]">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-[#202B25]">
            Your cart is currently empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6B756E]">
            Browse skin care, daily supplements, hair care, nutrition, oral
            care, and recovery essentials.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123D2E]"
          >
            Explore the Shop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Items List */}
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variantLabel}`}
                className="flex flex-col gap-4 rounded-2xl border border-[#E5EAE5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <span className="text-xs font-medium text-[#789B83]">
                      {item.category}
                    </span>
                    <Link
                      href={`/shop/${item.slug}`}
                      className="mt-0.5 block text-base font-semibold text-[#202B25] hover:text-[#174D3A]"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#6B756E]">
                      {item.variantLabel} · ${item.price.toFixed(2)} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-full border border-[#E5EAE5] bg-[#FAFAF7]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.variantLabel,
                          item.quantity - 1
                        )
                      }
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="px-3 py-1.5 text-[#202B25] hover:text-[#174D3A] cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="px-2.5 text-sm font-semibold text-[#202B25]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.variantLabel,
                          item.quantity + 1
                        )
                      }
                      aria-label={`Increase quantity of ${item.name}`}
                      className="px-3 py-1.5 text-[#202B25] hover:text-[#174D3A] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="min-w-16 text-right text-base font-semibold text-[#202B25]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      removeItem(item.productId, item.variantLabel)
                    }
                    aria-label={`Remove ${item.name}`}
                    className="rounded-lg p-2 text-[#6B756E] hover:bg-[#EAF1EB] hover:text-[#202B25] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Panel */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-[#E5EAE5] bg-white p-6">
              <h2 className="text-lg font-semibold text-[#202B25]">
                Order Summary
              </h2>

              <form onSubmit={handlePromoSubmit} className="mt-4 flex gap-2">
                <label htmlFor="cart-promo" className="sr-only">
                  Promo code
                </label>
                <input
                  id="cart-promo"
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Try WELLNESS10"
                  className="flex-1 rounded-full border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2 text-xs text-[#202B25] focus:border-[#174D3A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full border border-[#E5EAE5] px-4 py-2 text-xs font-semibold text-[#202B25] hover:border-[#789B83] cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {promoApplied && (
                <p className="mt-2 text-xs font-medium text-[#174D3A]">
                  Demo promo WELLNESS10 applied (10% off).
                </p>
              )}

              <dl className="mt-6 space-y-3 border-t border-[#E5EAE5] pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#6B756E]">Subtotal</dt>
                  <dd className="font-semibold text-[#202B25]">
                    ${subtotal.toFixed(2)}
                  </dd>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-[#174D3A]">
                    <dt>Discount (10%)</dt>
                    <dd>-${discount.toFixed(2)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#6B756E]">Estimated Shipping</dt>
                  <dd className="font-medium text-[#202B25]">
                    {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E5EAE5] pt-3 text-base font-semibold text-[#202B25]">
                  <dt>Estimated Total</dt>
                  <dd>${estimatedTotal.toFixed(2)}</dd>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#174D3A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#123D2E]"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
