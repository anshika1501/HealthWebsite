import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Placeholder Terms & Conditions template for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
        Legal Template (Placeholder)
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-[#202B25] sm:text-4xl">
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 text-sm text-[#6B756E]">
        Placeholder terms for <strong>{siteConfig.name}</strong>. Have legal
        counsel adapt these terms for your business jurisdiction, telehealth
        rules, and ecommerce policies before going live.
      </p>

      <div className="mt-10 space-y-8 rounded-3xl border border-[#E5EAE5] bg-white p-8 text-sm leading-relaxed text-[#6B756E]">
        <section>
          <h2 className="text-lg font-semibold text-[#202B25]">
            1. Informational Purpose Only
          </h2>
          <p className="mt-2">
            All service descriptions, guides, and wellness articles presented on
            this website are for educational purposes only. They do not
            establish a doctor-patient relationship and are not a substitute for
            professional medical diagnosis, emergency response, or treatment.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#202B25]">
            2. Demo Storefront &amp; Placeholder Brand
          </h2>
          <p className="mt-2">
            {siteConfig.name} is currently configured as a temporary brand
            placeholder. Product listings and simulated checkout flows are
            designed for demonstration until live inventory and payment
            processing are connected.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#202B25]">
            3. Intellectual Property &amp; Updates
          </h2>
          <p className="mt-2">
            Upon finalizing your brand name and company entity in{" "}
            <code>src/config/site.ts</code>, update this section with your
            registered company details and dispute-resolution terms.
          </p>
        </section>
      </div>
    </div>
  );
}
