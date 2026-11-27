import Link from "next/link";
import { Home, ShoppingBag, BookOpen, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center">
      {/* Large 404 */}
      <div className="text-[120px] font-bold leading-none tracking-tighter text-[#EAF1EB] select-none sm:text-[160px]">
        404
      </div>

      <div className="-mt-4">
        <h1 className="text-2xl font-semibold tracking-tight text-[#202B25] sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-sm text-base leading-relaxed text-[#6B756E]">
          The page you&rsquo;re looking for has moved, been removed, or never
          existed. Here are some helpful links instead.
        </p>
      </div>

      {/* Navigation cards */}
      <div className="mt-10 grid w-full max-w-sm gap-3 sm:max-w-md sm:grid-cols-3">
        {[
          {
            icon: Home,
            label: "Homepage",
            desc: "Start fresh from home",
            href: "/",
          },
          {
            icon: ShoppingBag,
            label: "Shop",
            desc: "Browse daily essentials",
            href: "/shop",
          },
          {
            icon: BookOpen,
            label: "Blog",
            desc: "Read health articles",
            href: "/blogs",
          },
        ].map(({ icon: Icon, label, desc, href }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col items-center rounded-2xl border border-[#E5EAE5] bg-white p-5 text-center transition-all hover:border-[#789B83] hover:shadow-sm"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF1EB] transition-colors group-hover:bg-[#174D3A]">
              <Icon
                className="h-5 w-5 text-[#174D3A] transition-colors group-hover:text-white"
                aria-hidden="true"
              />
            </div>
            <span className="text-sm font-semibold text-[#202B25]">{label}</span>
            <span className="mt-0.5 text-xs text-[#6B756E]">{desc}</span>
          </Link>
        ))}
      </div>

      {/* Services link */}
      <Link
        href="/services"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#174D3A] px-6 py-3 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#123D2E]"
      >
        View all care pathways
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
