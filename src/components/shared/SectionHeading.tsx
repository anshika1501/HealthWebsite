import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  align?: "left" | "center";
}) {
  const isCentered = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? "mx-auto max-w-2xl items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={isCentered ? "" : "max-w-2xl"}>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#202B25] sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-[#6B756E]">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E5EAE5] bg-white px-5 py-2.5 text-sm font-semibold text-[#174D3A] transition-colors hover:border-[#789B83] hover:bg-[#EAF1EB]/60"
        >
          {actionLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
