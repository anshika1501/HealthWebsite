"use client";

import React, { useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import { reviewCategories } from "@/data/reviews";

interface SubmittedFeedback {
  id: string;
  name: string;
  category: string;
  rating: number;
  comment: string;
}

export function ReviewFormClient() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>(reviewCategories[0]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [submittedList, setSubmittedList] = useState<SubmittedFeedback[]>([]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setError("Please provide your name (or initials) and feedback.");
      return;
    }
    setError("");
    setSubmittedList((prev) => [
      {
        id: `${Date.now()}`,
        name: name.trim(),
        category,
        rating,
        comment: comment.trim(),
      },
      ...prev,
    ]);
    setName("");
    setComment("");
    setRating(5);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Live Feedback Form */}
      <div className="lg:col-span-6">
        <div className="rounded-3xl border border-[#E5EAE5] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-[#202B25]">
            Share Feedback (Demo Submission)
          </h2>
          <p className="mt-2 text-sm text-[#6B756E]">
            In production, only verified orders and completed visits are
            published. You can test the submission workflow below.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="review-name"
                className="block text-xs font-semibold text-[#202B25]"
              >
                Your Name or Initials
              </label>
              <input
                id="review-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Alex M."
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="review-category"
                className="block text-xs font-semibold text-[#202B25]"
              >
                Care Pathway or Product Area
              </label>
              <select
                id="review-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
              >
                {reviewCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#202B25]">
                Rating
              </span>
              <div className="mt-2 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    aria-label={`Rate ${num} out of 5`}
                    className="rounded-lg p-1 cursor-pointer"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        num <= rating
                          ? "fill-[#174D3A] text-[#174D3A]"
                          : "text-[#E5EAE5]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="review-comment"
                className="block text-xs font-semibold text-[#202B25]"
              >
                Your Experience
              </label>
              <textarea
                id="review-comment"
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with our site navigation, clarity, or essentials..."
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE5] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#202B25] focus:border-[#174D3A] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-red-700">{error}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123D2E] cursor-pointer"
            >
              Submit Feedback Preview
            </button>
          </form>
        </div>
      </div>

      {/* Verified Review Display Area */}
      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-3xl border border-[#E5EAE5] bg-[#EAF1EB]/55 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-[#202B25]">
            Published Verified Reviews
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6B756E]">
            We do not populate placeholder websites with invented patient
            testimonials. Once live orders and appointments begin, verified
            reviews will display in this feed.
          </p>
        </div>

        {submittedList.map((entry) => (
          <div
            key={entry.id}
            className="rounded-2xl border border-[#789B83]/40 bg-white p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 text-[#174D3A]"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#202B25]">
                  {entry.name}
                </span>
                <span className="rounded-full bg-[#EAF1EB] px-2.5 py-0.5 text-[11px] font-medium text-[#174D3A]">
                  Session Preview
                </span>
              </div>
              <span className="text-xs text-[#789B83]">{entry.category}</span>
            </div>
            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: entry.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-[#174D3A] text-[#174D3A]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#6B756E]">
              {entry.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
