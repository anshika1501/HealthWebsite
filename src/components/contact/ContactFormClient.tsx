"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const topics = [
  "General Care Question",
  "Skin Care",
  "Health Care",
  "Hair Care",
  "Weight Loss & Gain",
  "Dental Care",
  "Fitness & Wellness",
  "Shop & Order Support",
];

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || !message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    }, 350);
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-[#E5EAE5] bg-white p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF1EB] text-[#174D3A]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-xl font-semibold text-[#202B25]">
          Inquiry received (Demo Preview)
        </h2>
        <p className="mt-2 text-sm text-[#6B756E]">
          Thank you for reaching out. Connect your email service or CRM webhook
          to route form submissions in production.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-[#E5EAE5] px-5 py-2.5 text-xs font-semibold text-[#202B25] hover:border-[#789B83] cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#E5EAE5] bg-white p-6 sm:p-8 space-y-5"
      noValidate
    >
      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs font-semibold text-[#202B25]"
        >
          Full Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-xs font-semibold text-[#202B25]"
        >
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-xs font-semibold text-[#202B25]"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
        >
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[#202B25]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can our care or support team assist you?"
          className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p className="text-xs font-medium text-red-700">
          Please enter your name, a valid email address, and a message.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#174D3A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#123D2E] disabled:opacity-60 cursor-pointer"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
