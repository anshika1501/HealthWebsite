import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";
import { ProductCard } from "@/components/shop/ProductCard";
import { MedicalDisclaimer } from "@/components/shared/MedicalDisclaimer";
import { JsonLd } from "@/components/shared/JsonLd";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.tagline,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.tagline,
    image: `${siteConfig.url}${product.image}`,
    brand: { "@type": "Brand", name: siteConfig.name },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: Math.min(...product.variants.map((v) => v.price)).toFixed(2),
      highPrice: Math.max(...product.variants.map((v) => v.price)).toFixed(2),
      offerCount: product.variants.length,
      availability: "https://schema.org/InStock",
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Shop", item: `${siteConfig.url}/shop` },
        { "@type": "ListItem", position: 3, name: product.name, item: `${siteConfig.url}/shop/${product.slug}` },
      ],
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B756E] hover:text-[#174D3A]"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        Back to Shop
      </Link>

      <div className="mt-8">
        <ProductDetailClient product={product} />
      </div>

      <div className="mt-12">
        <MedicalDisclaimer compact />
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-[#E5EAE5] pt-14">
          <h2 className="text-2xl font-semibold text-[#202B25]">
            Pairs well in {product.category}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
    </>
  );
}
