"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { NewsletterSuccessModal } from "@/components/shared/NewsletterSuccessModal";

export function NewsletterSection({
  title = "Evidence-informed wellness notes, delivered calmly once a week.",
  description = "Practical guides on skin barrier care, nutrition, movement, and preventive checkups—zero spam.",
}: {
  title?: string;
  description?: string;
}) {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@") || !trimmed.includes(".")) {
      setStatus("error");
      return;
    }
    setSubmittedEmail(trimmed);
    setStatus("success");
    setIsModalOpen(true);
    setEmail("");
  }

  return (
    <>
      <section className="rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB] px-6 py-12 sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#174D3A]">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Weekly Wellness Dispatch
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-[#202B25] sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6B756E] sm:text-base">
              {description}
            </p>
          </div>

          <div className="w-full max-w-md">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row" noValidate>
              <label htmlFor="section-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="section-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Enter your email"
                className="flex-1 rounded-full border border-[#E5EAE5] bg-white px-5 py-3 text-sm text-[#202B25] placeholder:text-[#6B756E] focus:border-[#174D3A] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123D2E] cursor-pointer"
              >
                Subscribe
              </button>
            </form>
            {status === "error" && (
              <p className="mt-2 text-xs font-medium text-red-700">
                Please enter a valid email address.
              </p>
            )}
            {status === "success" && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#174D3A]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Thank you! Check your screen for your subscription confirmation.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Pop-up modal */}
      <NewsletterSuccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        email={submittedEmail}
      />
    </>
  );
}
