"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Leaf,
  Menu,
  ShoppingBag,
  X,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";

export function Header() {
  const pathname = usePathname();
  const { totalItems, openDrawer } = useCart();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isServiceActive = pathname.startsWith("/services");

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAE5] bg-[#FAFAF7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174D3A] rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#174D3A] text-[#FAFAF7] transition-colors group-hover:bg-[#123D2E]">
            <Leaf className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-lg font-semibold tracking-tight text-[#202B25] leading-none">
              {siteConfig.name}
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-widest text-[#6B756E]">
              Healthcare &amp; Wellness
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-[#EAF1EB] text-[#174D3A]"
                : "text-[#202B25] hover:bg-[#EAF1EB]/60 hover:text-[#174D3A]"
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                isServiceActive
                  ? "bg-[#EAF1EB] text-[#174D3A]"
                  : "text-[#202B25] hover:bg-[#EAF1EB]/60 hover:text-[#174D3A]"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-[460px] rounded-2xl border border-[#E5EAE5] bg-white p-4 shadow-lg"
              >
                <div className="mb-3 flex items-center justify-between border-b border-[#E5EAE5] pb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#6B756E]">
                    Care Pathways
                  </span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#174D3A] hover:underline"
                  >
                    All Services
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {siteConfig.servicesNav.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      role="menuitem"
                      className={`rounded-xl p-3 transition-colors ${
                        pathname === item.href
                          ? "bg-[#EAF1EB] text-[#174D3A]"
                          : "hover:bg-[#FAFAF7]"
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#202B25]">
                        {item.title}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#6B756E]">
                        {item.shortDesc}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {siteConfig.mainNav
            .filter((item) => item.href !== "/")
            .map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#EAF1EB] text-[#174D3A]"
                      : "text-[#202B25] hover:bg-[#EAF1EB]/60 hover:text-[#174D3A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart with ${totalItems} items`}
            className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#E5EAE5] bg-white px-3.5 text-sm font-medium text-[#202B25] transition-colors hover:border-[#789B83] hover:bg-[#EAF1EB]/50 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#174D3A]" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#174D3A] px-1.5 text-xs font-semibold text-white"
              aria-live="polite"
            >
              {totalItems}
            </span>
          </button>

          <Link
            href="/services"
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-full bg-[#174D3A] px-5 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#123D2E]"
          >
            Explore Care
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5EAE5] bg-white text-[#202B25] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#E5EAE5] bg-[#FAFAF7] px-4 py-5 lg:hidden">
          <nav aria-label="Mobile Navigation" className="space-y-1">
            <Link
              href="/"
              className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-[#202B25] hover:bg-[#EAF1EB]"
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium text-[#202B25] hover:bg-[#EAF1EB] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 space-y-1 pl-4">
                  <Link
                    href="/services"
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#174D3A] hover:bg-[#EAF1EB]/60"
                  >
                    All Services Overview
                  </Link>
                  {siteConfig.servicesNav.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm text-[#202B25] hover:bg-[#EAF1EB]/60"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {siteConfig.mainNav
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-[#202B25] hover:bg-[#EAF1EB]"
                >
                  {item.label}
                </Link>
              ))}

            <div className="pt-3">
              <Link
                href="/services"
                className="flex w-full items-center justify-center rounded-full bg-[#174D3A] px-5 py-3 text-sm font-semibold text-[#FAFAF7]"
              >
                Explore Care
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
