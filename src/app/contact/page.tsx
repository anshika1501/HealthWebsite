import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Send an inquiry or view placeholder support hours and contact channels.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
          Care &amp; Order Support
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#202B25] sm:text-5xl">
          Reach out anytime.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#6B756E] sm:text-lg">
          Have questions about a care pathway, daily essential, or order? Send
          a note below. For medical emergencies, please contact local emergency
          services immediately.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactFormClient />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-[#E5EAE5] bg-white p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#202B25]">
              Contact Channels (Placeholders)
            </h2>
            <p className="mt-1 text-xs text-[#6B756E]">
              Update these fields in <code>src/config/site.ts</code> before
              launch.
            </p>
            <ul className="mt-6 space-y-4 text-sm text-[#202B25]">
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#174D3A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-[#6B756E]">{siteConfig.contact.email}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#174D3A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-[#6B756E]">{siteConfig.contact.phone}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#174D3A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-[#6B756E]">{siteConfig.contact.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#174D3A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Support Hours</p>
                  <p className="text-[#6B756E]">{siteConfig.contact.hours}</p>
                </div>
              </li>
            </ul>
          </div>

          <MedicalDisclaimer />
        </div>
      </div>
    </div>
  );
}
