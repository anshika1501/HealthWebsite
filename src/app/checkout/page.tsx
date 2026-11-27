"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, ShieldAlert } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
  });
  const [error, setError] = useState("");
  const [orderReference, setOrderReference] = useState<string | null>(null);

  const shippingCost =
    shippingMethod === "express" ? 14 : subtotal >= 65 || subtotal === 0 ? 0 : 6;
  const total = subtotal + shippingCost;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !formData.fullName.trim() ||
      !formData.email.includes("@") ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.postalCode.trim()
    ) {
      setError("Please complete all required shipping and contact fields.");
      return;
    }
    setError("");
    const refId = `DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderReference(refId);
    clearCart();
  }

  if (orderReference) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl border border-[#E5EAE5] bg-white p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF1EB] text-[#174D3A]">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#789B83]">
            Demo Order Confirmation
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-[#202B25]">
            Thank you, {formData.fullName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B756E]">
            Your simulated order reference is{" "}
            <strong className="text-[#202B25]">{orderReference}</strong>. No
            real payment was processed and no personal payment details were
            collected.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123D2E]"
            >
              Return to Shop
            </Link>
            <Link
              href="/"
              className="rounded-full border border-[#E5EAE5] px-6 py-3 text-sm font-semibold text-[#202B25] hover:border-[#789B83]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
          Checkout Preview
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-[#202B25] sm:text-4xl">
          Complete your demo order
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#E5EAE5] bg-white p-10 text-center">
          <p className="text-sm text-[#6B756E]">
            Your bag is empty. Add essentials from the shop before checking out.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white"
          >
            Browse Shop
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-10 grid gap-10 lg:grid-cols-12"
          noValidate
        >
          <div className="space-y-8 lg:col-span-7">
            {/* Contact & Shipping */}
            <div className="rounded-3xl border border-[#E5EAE5] bg-white p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-[#202B25]">
                1. Contact &amp; Shipping Address
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold text-[#202B25]"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-semibold text-[#202B25]"
                  >
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-semibold text-[#202B25]"
                  >
                    Street Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-semibold text-[#202B25]"
                  >
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-postal"
                    className="block text-xs font-semibold text-[#202B25]"
                  >
                    Postal / ZIP Code
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    required
                    value={formData.postalCode}
                    onChange={(e) =>
                      setFormData({ ...formData, postalCode: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Options */}
            <div className="rounded-3xl border border-[#E5EAE5] bg-white p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-[#202B25]">
                2. Delivery Speed
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 ${
                    shippingMethod === "standard"
                      ? "border-[#174D3A] bg-[#EAF1EB]/60"
                      : "border-[#E5EAE5]"
                  }`}
                >
                  <input
                    type="radio"
                    name="shippingMethod"
                    checked={shippingMethod === "standard"}
                    onChange={() => setShippingMethod("standard")}
                    className="mt-1 accent-[#174D3A]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#202B25]">
                      Standard Shipping
                    </p>
                    <p className="text-xs text-[#6B756E]">
                      3–5 business days · {subtotal >= 65 ? "Free" : "$6.00"}
                    </p>
                  </div>
                </label>

                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 ${
                    shippingMethod === "express"
                      ? "border-[#174D3A] bg-[#EAF1EB]/60"
                      : "border-[#E5EAE5]"
                  }`}
                >
                  <input
                    type="radio"
                    name="shippingMethod"
                    checked={shippingMethod === "express"}
                    onChange={() => setShippingMethod("express")}
                    className="mt-1 accent-[#174D3A]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#202B25]">
                      Express Shipping
                    </p>
                    <p className="text-xs text-[#6B756E]">
                      1–2 business days · $14.00
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Simulated Payment Notice */}
            <div className="rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB]/55 p-6">
              <div className="flex items-start gap-3">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#174D3A]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-semibold text-[#202B25]">
                    3. Payment Gateway Placeholder
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B756E]">
                    This storefront preview simulates order placement locally
                    without collecting credit card numbers. Connect Stripe or
                    your preferred payment processor before production launch.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E5EAE5] bg-white p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-[#202B25]">
                Order Summary
              </h2>
              <ul className="mt-4 divide-y divide-[#E5EAE5]">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.variantLabel}`}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium text-[#202B25]">
                        {item.name} &times; {item.quantity}
                      </p>
                      <p className="text-xs text-[#6B756E]">
                        {item.variantLabel}
                      </p>
                    </div>
                    <span className="font-semibold text-[#202B25]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-2.5 border-t border-[#E5EAE5] pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#6B756E]">Subtotal</dt>
                  <dd className="font-medium">${subtotal.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B756E]">Shipping</dt>
                  <dd className="font-medium">
                    {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E5EAE5] pt-3 text-base font-semibold text-[#202B25]">
                  <dt>Total</dt>
                  <dd>${total.toFixed(2)}</dd>
                </div>
              </dl>

              {error && (
                <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#174D3A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#123D2E] cursor-pointer"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                Place Demo Order
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
