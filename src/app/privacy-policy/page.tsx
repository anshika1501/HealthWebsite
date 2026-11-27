import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Placeholder Privacy Policy template for ${siteConfig.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
        Legal Template (Placeholder)
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-[#202B25] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-[#6B756E]">
        Placeholder policy for <strong>{siteConfig.name}</strong>. Replace this
        document with a policy reviewed by qualified legal and healthcare
        compliance counsel prior to production launch.
      </p>

      <div className="mt-10 space-y-8 rounded-3xl border border-[#E5EAE5] bg-white p-8 text-sm leading-relaxed text-[#6B756E]">
        <section>
          <h2 className="text-lg font-semibold text-[#202B25]">
            1. Information Collection (Demo State)
          </h2>
          <p className="mt-2">
            In this frontend demonstration build, shopping bag items are stored
            only in your browser&apos;s local storage (`localStorage`). Form
            submissions on Contact, Newsletter, Reviews, and Checkout operate
            locally in the browser and do not transmit protected health
            information (PHI) to an external server.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#202B25]">
            2. How Production Data Should Be Handled
          </h2>
          <p className="mt-2">
            Before accepting live patient inquiries, clinical intakes, or
            ecommerce orders, integrate compliant backend storage, encrypted
            transport, payment tokenization, and region-specific healthcare
            privacy safeguards (such as HIPAA or GDPR where applicable).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#202B25]">
            3. Contact for Privacy Questions
          </h2>
          <p className="mt-2">
            Direct privacy inquiries to:{" "}
            <strong className="text-[#202B25]">
              {siteConfig.contact.email}
            </strong>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
