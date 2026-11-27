import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { healthcareServices } from "@/data/services";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/shop",
    "/blogs",
    "/about",
    "/reviews",
    "/contact",
    "/cart",
    "/checkout",
    "/newsletter",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  healthcareServices.forEach((s) => {
    entries.push({
      url: `${siteConfig.url}${s.href}`,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  });

  products.forEach((p) => {
    entries.push({
      url: `${siteConfig.url}/shop/${p.slug}`,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  });

  blogPosts.forEach((b) => {
    entries.push({
      url: `${siteConfig.url}/blogs/${b.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });

  return entries;
}
