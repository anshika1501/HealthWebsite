import React from "react";
import { Info } from "lucide-react";

export function MedicalDisclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border border-[#E5EAE5] bg-[#EAF1EB]/55 text-[#6B756E] ${
        compact ? "px-4 py-3 text-xs" : "px-5 py-4 text-sm"
      }`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" aria-hidden="true" />
      <p className="leading-relaxed">
        <strong className="font-semibold text-[#202B25]">
          Educational Notice:
        </strong>{" "}
        Content, routines, and products on this placeholder platform are for
        general wellness and informational purposes only and do not constitute
        medical advice, diagnosis, or treatment. Always consult a licensed
        healthcare professional for personal medical guidance.
      </p>
    </div>
  );
}
