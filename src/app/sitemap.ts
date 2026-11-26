import type { MetadataRoute } from "next";
import { blogCategories, blogPosts } from "@/data/blog";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { specialties } from "@/data/specialties";
import { slugify } from "@/lib/utils";

const base = site.url.replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified?: string) => ({
    url: `${base}${path}`,
    lastModified: lastModified ? new Date(lastModified) : undefined,
    priority,
  });

  return [
    page("/", 1),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/specialties", 0.9),
    ...specialties.map((s) => page(`/specialties/${s.slug}`, 0.6)),
    page("/about", 0.7),
    page("/contact", 0.7),
    page("/free-billing-analysis", 0.8),
    page("/faqs", 0.6),
    page("/blog", 0.7),
    ...blogCategories.map((c) => page(`/blog/category/${slugify(c)}`, 0.4)),
    ...blogPosts.map((p) => page(`/blog/${p.slug}`, 0.6, p.date)),
    page("/privacy-policy", 0.2),
    page("/terms", 0.2),
    page("/hipaa-notice", 0.2),
  ];
}
