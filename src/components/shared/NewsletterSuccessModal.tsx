"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, X, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

interface NewsletterSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  email?: string;
}

export function NewsletterSuccessModal({
  isOpen,
  onClose,
  email,
}: NewsletterSuccessModalProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="newsletter-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#202B25]/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-md scale-100 transform overflow-hidden rounded-3xl border border-[#E5EAE5] bg-[#FAFAF7] p-7 text-center shadow-2xl transition-all sm:p-9">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[#6B756E] transition-colors hover:bg-[#EAF1EB] hover:text-[#202B25] focus:outline-none focus:ring-2 focus:ring-[#789B83]"
          aria-label="Close dialog"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Celebratory Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF1EB] text-[#174D3A] ring-8 ring-[#EAF1EB]/50">
          <CheckCircle2 className="h-8 w-8 text-[#174D3A]" aria-hidden="true" />
        </div>

        {/* Tag */}
        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#EAF1EB] px-3 py-1 text-xs font-semibold text-[#174D3A]">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Subscription Confirmed
        </div>

        {/* Headings */}
        <h3
          id="newsletter-modal-title"
          className="mt-3 text-2xl font-semibold tracking-tight text-[#202B25]"
        >
          Welcome to {siteConfig.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#6B756E]">
          {email ? (
            <>
              We&rsquo;ve sent a confirmation to{" "}
              <strong className="font-semibold text-[#202B25]">{email}</strong>.
            </>
          ) : (
            <>Thank you for joining our weekly wellness community.</>
          )}{" "}
          You&rsquo;ll receive calm, evidence-informed guidance on skin health,
          preventive care, nutrition, and daily routines.
        </p>

        {/* Perks Box */}
        <div className="mt-6 rounded-2xl border border-[#E5EAE5] bg-white p-4 text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#174D3A]">
            What to expect:
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-[#6B756E]">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#789B83]" />
              Weekly deep-dives into barrier health &amp; preventive habits
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#789B83]" />
              Subscriber-exclusive seasonal guides and routine checklists
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#789B83]" />
              Strictly zero spam &amp; 1-click unsubscribe at any time
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Link
            href="/blogs"
            onClick={onClose}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#174D3A] px-5 py-3 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#123D2E]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Read Articles
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex flex-1 items-center justify-center rounded-full border border-[#E5EAE5] bg-white px-5 py-3 text-sm font-semibold text-[#202B25] transition-colors hover:bg-[#EAF1EB]/50"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
