"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Leaf, Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { NewsletterSuccessModal } from "@/components/shared/NewsletterSuccessModal";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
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
    <footer className="border-t border-[#E5EAE5] bg-[#202B25] text-[#FAFAF7]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Intro & Newsletter */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#789B83] text-[#202B25]">
                <Leaf className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold tracking-tight text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EAF1EB]/80">
              {siteConfig.description}
            </p>
            <p className="mt-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs leading-relaxed text-[#EAF1EB]/75">
              {siteConfig.placeholderNotice}
            </p>

            {/* Footer Newsletter */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
                Weekly Wellness Digest
              </p>
              <form onSubmit={handleSubscribe} className="mt-2.5 flex gap-2" noValidate>
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-[#789B83] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#789B83] px-5 py-2.5 text-sm font-semibold text-[#202B25] transition-colors hover:bg-[#EAF1EB] cursor-pointer"
                >
                  Join
                </button>
              </form>
              {status === "error" && (
                <p className="mt-2 text-xs text-amber-300">
                  Please enter a valid email address.
                </p>
              )}
              {status === "success" && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#EAF1EB]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#789B83]" aria-hidden="true" />
                  Subscribed to the demo newsletter preview.
                </p>
              )}
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EAF1EB]/85">
              {siteConfig.servicesNav.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop & Quick Links */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
                Shop
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EAF1EB]/85">
                <li>
                  <Link href="/shop" className="hover:text-white">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=Skin+Care"
                    className="hover:text-white"
                  >
                    Skin Care
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=Health+Care"
                    className="hover:text-white"
                  >
                    Daily Supplements
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=Hair+Care"
                    className="hover:text-white"
                  >
                    Hair &amp; Scalp
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-white">
                    View Cart
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EAF1EB]/85">
                <li>
                  <Link href="/about" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="hover:text-white">
                    Health Library
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-white">
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white">
                    All Services
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Placeholders & Socials */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
              Contact (Placeholders)
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#EAF1EB]/85">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#789B83]" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#789B83]" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#789B83]" aria-hidden="true" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#789B83]">
                Social Channels
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {siteConfig.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#EAF1EB]/80 transition-colors hover:border-[#789B83] hover:text-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#EAF1EB]/70 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name} (Placeholder Brand).
            Educational &amp; commerce demo—not medical advice.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      <NewsletterSuccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        email={submittedEmail}
      />
    </footer>
  );
}
