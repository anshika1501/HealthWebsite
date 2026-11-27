import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blogs";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAE5] bg-white transition-all duration-200 hover:border-[#789B83] hover:shadow-sm">
      <div>
        <Link
          href={`/blogs/${post.slug}`}
          className="block aspect-[16/10] overflow-hidden bg-[#EAF1EB]"
        >
          <img
            src={post.image}
            alt={post.imageAlt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="p-5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="rounded-full bg-[#EAF1EB] px-2.5 py-1 font-semibold text-[#174D3A]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#6B756E]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>
          <Link href={`/blogs/${post.slug}`} className="mt-3 block">
            <h3 className="text-lg font-semibold leading-snug text-[#202B25] group-hover:text-[#174D3A]">
              {post.title}
            </h3>
          </Link>
          <p className="mt-2 text-sm leading-relaxed text-[#6B756E] line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </div>
      <div className="px-5 pb-5">
        <Link
          href={`/blogs/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D3A] hover:underline"
        >
          Read article
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
