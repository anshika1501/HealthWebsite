import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, HeartHandshake, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about our care philosophy, placeholder brand configuration, and commitment to transparent, human-centered wellness.",
};

export default function AboutPage() {
  const principles = [
    {
      icon: Compass,
      title: "Clarity Over Noise",
      description:
        "Health decisions are stressful enough without cluttered navigation, aggressive popups, or contradictory wellness buzzwords.",
    },
    {
      icon: ShieldCheck,
      title: "Zero Fabricated Claims",
      description:
        "We intentionally avoid invented clinician biographies, synthetic star ratings, or unsupported promises about instant cures.",
    },
    {
      icon: HeartHandshake,
      title: "Connected Habits",
      description:
        "Skin, primary care, hair, weight, dental health, and physical movement reinforce each other—so our platform connects them.",
    },
    {
      icon: BookOpen,
      title: "Configurable Identity",
      description:
        "This website uses a central placeholder brand configuration so your finalized clinic name, legal entity, and clinical reviewers drop in cleanly.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Intro */}
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
            About {siteConfig.name}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
            Calm, trustworthy healthcare design built around real people.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#6B756E] sm:text-lg">
            {siteConfig.name} is a modular healthcare and wellness web platform
            concept combining dedicated service pathways, an everyday apothecary
            shop, and readable health education.
          </p>
          <div className="mt-6 rounded-2xl border border-[#E5EAE5] bg-[#EAF1EB]/60 p-4 text-sm text-[#202B25]">
            <strong className="font-semibold">Placeholder Identity Note:</strong>{" "}
            {siteConfig.placeholderNotice}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123D2E]"
            >
              Explore 6 Care Tracks
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-[#E5EAE5] bg-white px-6 py-3 text-sm font-semibold text-[#202B25] hover:border-[#789B83]"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB]">
            <img
              src="/images/hero-wellness.jpg"
              alt="Sunlit modern wellness lounge with natural oak and sage greenery"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Principles */}
      <section className="mt-20">
        <h2 className="text-3xl font-semibold text-[#202B25]">
          Design &amp; Editorial Principles
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-[#E5EAE5] bg-white p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF1EB] text-[#174D3A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#202B25]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B756E]">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-16">
        <MedicalDisclaimer />
      </div>
    </div>
  );
}
