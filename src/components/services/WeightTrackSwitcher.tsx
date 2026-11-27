"use client";

import React, { useState } from "react";
import { CheckCircle2, Flame, TrendingUp } from "lucide-react";

const tracks = {
  loss: {
    label: "Healthy Weight Loss",
    subtitle: "Satiety-first steady fat loss without crash restriction",
    calorieApproach: "Moderate 300–400 kcal daily deficit",
    proteinTarget: "25–35g protein anchor per main meal",
    movementFocus: "Daily walking + 2–3 strength sessions weekly",
    pillars: [
      "Half-plate colorful fibrous vegetables for meal volume",
      "Slow-digesting whole carbs timed around daily activity",
      "Consistent sleep & stress rhythm to support hunger signals",
    ],
  },
  gain: {
    label: "Healthy Weight & Lean Gain",
    subtitle: "Gentle, digestible surplus paired with progressive strength",
    calorieApproach: "Steady 250–400 kcal nourishing surplus",
    proteinTarget: "Balanced protein across 3 meals + 1–2 snacks",
    movementFocus: "Progressive resistance training 3x weekly",
    pillars: [
      "Nutrient-dense smoothies with clean protein, oats, and nut butter",
      "Olive oil, avocado, and seeds added naturally to warm dishes",
      "Post-meal walking and hydration pacing for digestive comfort",
    ],
  },
};

export function WeightTrackSwitcher() {
  const [mode, setMode] = useState<"loss" | "gain">("loss");
  const active = tracks[mode];

  return (
    <div className="rounded-3xl border border-[#E5EAE5] bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5EAE5] pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#789B83]">
            Interactive Pathway Preview
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-[#202B25]">
            Switch between Weight Loss &amp; Healthy Gain frameworks
          </h2>
        </div>

        <div className="inline-flex rounded-full border border-[#E5EAE5] bg-[#FAFAF7] p-1">
          <button
            type="button"
            onClick={() => setMode("loss")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              mode === "loss"
                ? "bg-[#174D3A] text-white"
                : "text-[#6B756E] hover:text-[#202B25]"
            }`}
          >
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            Weight Loss
          </button>
          <button
            type="button"
            onClick={() => setMode("gain")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              mode === "gain"
                ? "bg-[#174D3A] text-white"
                : "text-[#6B756E] hover:text-[#202B25]"
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
            Healthy Gain
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xl font-semibold text-[#202B25]">
            {active.label}
          </h3>
          <p className="text-sm text-[#6B756E]">{active.subtitle}</p>
          <div className="space-y-2.5 pt-2">
            <div className="rounded-xl bg-[#EAF1EB]/60 px-4 py-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#174D3A]">
                Energy Pacing
              </span>
              <p className="text-sm font-medium text-[#202B25]">
                {active.calorieApproach}
              </p>
            </div>
            <div className="rounded-xl bg-[#FAFAF7] border border-[#E5EAE5] px-4 py-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#789B83]">
                Protein Anchor
              </span>
              <p className="text-sm font-medium text-[#202B25]">
                {active.proteinTarget}
              </p>
            </div>
            <div className="rounded-xl bg-[#FAFAF7] border border-[#E5EAE5] px-4 py-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#789B83]">
                Movement Pairing
              </span>
              <p className="text-sm font-medium text-[#202B25]">
                {active.movementFocus}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center rounded-2xl border border-[#E5EAE5] bg-[#FAFAF7] p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#174D3A]">
            Daily Execution Pillars
          </p>
          <ul className="mt-4 space-y-4">
            {active.pillars.map((pillar) => (
              <li key={pillar} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#174D3A]"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-[#202B25]">
                  {pillar}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
