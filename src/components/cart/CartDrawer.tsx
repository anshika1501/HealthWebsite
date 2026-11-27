"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    totalItems,
    subtotal,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape" && isDrawerOpen) {
        closeDrawer();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const freeShippingThreshold = 65;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div
        className="fixed inset-0 bg-[#202B25]/45 backdrop-blur-xs"
        onClick={closeDrawer}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAFAF7] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5EAE5] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#174D3A]" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-[#202B25]">
              Your Care Bag ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="rounded-lg p-1.5 text-[#6B756E] transition-colors hover:bg-[#EAF1EB] hover:text-[#202B25] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free shipping indicator */}
        <div className="border-b border-[#E5EAE5] bg-[#EAF1EB]/60 px-6 py-3">
          {remainingForFreeShipping > 0 ? (
            <p className="text-xs font-medium text-[#202B25]">
              Add{" "}
              <span className="font-semibold text-[#174D3A]">
                ${remainingForFreeShipping.toFixed(2)}
              </span>{" "}
              more for complimentary standard shipping.
            </p>
          ) : (
            <p className="text-xs font-semibold text-[#174D3A]">
              You have unlocked complimentary standard shipping.
            </p>
          )}
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF1EB] text-[#174D3A]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#202B25]">
                Your bag is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#6B756E]">
                Explore daily essentials across skin, primary health, hair,
                weight management, dental, and recovery.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#174D3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#123D2E]"
              >
                Browse Shop
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.variantLabel}`}
                  className="flex gap-4 rounded-2xl border border-[#E5EAE5] bg-white p-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/shop/${item.slug}`}
                          onClick={closeDrawer}
                          className="text-sm font-semibold text-[#202B25] hover:text-[#174D3A]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#6B756E]">
                          {item.variantLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeItem(item.productId, item.variantLabel)
                        }
                        aria-label={`Remove ${item.name}`}
                        className="rounded-md p-1 text-[#6B756E] hover:bg-[#EAF1EB] hover:text-[#202B25] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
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
                          className="px-2.5 py-1 text-[#202B25] hover:text-[#174D3A] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2 text-xs font-semibold text-[#202B25]">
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
                          className="px-2.5 py-1 text-[#202B25] hover:text-[#174D3A] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#202B25]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="border-t border-[#E5EAE5] bg-white px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6B756E]">Subtotal</span>
              <span className="text-base font-semibold text-[#202B25]">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#6B756E]">
              Shipping &amp; taxes calculated at checkout.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center rounded-full border border-[#E5EAE5] px-4 py-3 text-sm font-semibold text-[#202B25] transition-colors hover:border-[#789B83] hover:bg-[#EAF1EB]/50"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center rounded-full bg-[#174D3A] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123D2E]"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
