"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Mail,
  ArrowRight,
  Sparkles,
  BookOpen,
  ShieldCheck,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const topics = [
  "Skin & Hair Care",
  "Preventive Health",
  "Weight Management",
  "Dental Wellness",
  "Fitness & Recovery",
  "Product Guides",
  "Editorial Deep-Dives",
];

function SuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-[#202B25]/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative w-full max-w-md rounded-2xl bg-[#FAFAF7] p-8 shadow-2xl ring-1 ring-[#E5EAE5]">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#6B756E] transition-colors hover:bg-[#EAF1EB] hover:text-[#174D3A]"
          aria-label="Close confirmation dialog"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF1EB]">
            <CheckCircle2 className="h-8 w-8 text-[#174D3A]" aria-hidden="true" />
          </div>

          <h2
            id="success-modal-title"
            className="text-2xl font-semibold tracking-tight text-[#202B25]"
          >
            You&rsquo;re subscribed!
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B756E]">
            Welcome to the {siteConfig.name} newsletter. Watch your inbox for
            thoughtful, evidence-informed content — no spam, unsubscribe
            anytime.
          </p>

          <div className="mt-6 w-full space-y-2">
            <Link
              href="/blogs"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#123D2E]"
            >
              Browse our latest articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              onClick={onClose}
              className="w-full rounded-full border border-[#E5EAE5] px-6 py-3 text-sm font-medium text-[#6B756E] transition-colors hover:border-[#789B83] hover:text-[#174D3A]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    // Simulate async submission
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    setShowModal(true);

    // Reset form
    setEmail("");
    setName("");
    setSelectedTopics([]);
  };

  return (
    <>
      {showModal && <SuccessModal onClose={() => setShowModal(false)} />}

      <div className="min-h-screen bg-[#FAFAF7]">
        {/* Page hero */}
        <section className="border-b border-[#E5EAE5] bg-[#EAF1EB]/40 py-14 sm:py-20">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5EAE5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#174D3A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Free newsletter &mdash; unsubscribe anytime
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
              Health insight, delivered calmly.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#6B756E]">
              Join readers who get evidence-informed health articles, product
              guides, and wellness tips from {siteConfig.name} — with no noise
              or upselling.
            </p>
          </div>
        </section>

        {/* What you get */}
        <section className="border-b border-[#E5EAE5] py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  icon: BookOpen,
                  title: "Weekly articles",
                  desc: "Deep-dives on skin, hair, weight, dental, and primary health topics written in plain language.",
                },
                {
                  icon: ShieldCheck,
                  title: "No hype, no spam",
                  desc: "Every edition is carefully edited. We never sell your data or forward your address to third parties.",
                },
                {
                  icon: Mail,
                  title: "Your inbox, your control",
                  desc: "Unsubscribe in one click at any time. You choose your interests below.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-4 rounded-2xl border border-[#E5EAE5] bg-white p-5"
                >
                  <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[#EAF1EB]">
                    <Icon className="h-5 w-5 text-[#174D3A]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#202B25]">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B756E]">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subscription form */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="rounded-2xl border border-[#E5EAE5] bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-[#202B25]">
                Subscribe to the newsletter
              </h2>
              <p className="mt-1 text-sm text-[#6B756E]">
                Takes 30 seconds. Free forever.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {/* Name */}
                <div>
                  <label
                    htmlFor="newsletter-name"
                    className="mb-1.5 block text-sm font-medium text-[#202B25]"
                  >
                    First name{" "}
                    <span className="font-normal text-[#6B756E]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="newsletter-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your first name"
                    autoComplete="given-name"
                    className="w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-3 text-sm text-[#202B25] placeholder-[#6B756E]/60 outline-none transition focus:border-[#789B83] focus:ring-2 focus:ring-[#EAF1EB]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="newsletter-email"
                    className="mb-1.5 block text-sm font-medium text-[#202B25]"
                  >
                    Email address{" "}
                    <span className="text-[#789B83]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-describedby={error ? "email-error" : undefined}
                    className={`w-full rounded-xl border bg-[#FAFAF7] px-4 py-3 text-sm text-[#202B25] placeholder-[#6B756E]/60 outline-none transition focus:ring-2 focus:ring-[#EAF1EB] ${
                      error
                        ? "border-red-400 focus:border-red-400"
                        : "border-[#E5EAE5] focus:border-[#789B83]"
                    }`}
                  />
                  {error && (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs text-red-600"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}
                </div>

                {/* Topic interests */}
                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-[#202B25]">
                    Topics you care about{" "}
                    <span className="font-normal text-[#6B756E]">
                      (optional)
                    </span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => {
                      const active = selectedTopics.includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => toggleTopic(topic)}
                          aria-pressed={active}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? "border-[#174D3A] bg-[#174D3A] text-white"
                              : "border-[#E5EAE5] bg-white text-[#6B756E] hover:border-[#789B83] hover:text-[#174D3A]"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Privacy note */}
                <p className="text-xs text-[#6B756E]">
                  By subscribing you agree to receive editorial emails from{" "}
                  {siteConfig.name}. We will never share your information.{" "}
                  <Link
                    href="/privacy-policy"
                    className="underline underline-offset-2 hover:text-[#174D3A]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#174D3A] px-6 py-3.5 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#123D2E] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span
                        className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                        aria-hidden="true"
                      />
                      Subscribing…
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Subscribe — it&rsquo;s free
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Back link */}
            <div className="mt-8 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm text-[#6B756E] transition-colors hover:text-[#174D3A]"
              >
                &larr; Back to home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
