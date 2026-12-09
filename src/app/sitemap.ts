import type { MetadataRoute } from "next";
import { applications } from "@/content/applications";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { resources } from "@/content/resources";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({ url: absoluteUrl(path), lastModified: now, changeFrequency, priority });
  return [
    entry("/", 1),
    entry("/x-tend", 0.95),
    entry("/x-tend/products", 0.9),
    ...products.map((p) => entry(`/x-tend/products/${p.slug}`, 0.9)),
    entry("/x-tend/reduce-fuel-consumption", 0.9),
    entry("/x-tend/applications", 0.8),
    ...applications.map((a) => entry(`/x-tend/applications/${a.slug}`, 0.8)),
    entry("/x-tend/industries", 0.7),
    ...industries.map((i) => entry(`/x-tend/industries/${i.slug}`, 0.7)),
    entry("/x-tend/services", 0.7),
    ...services.map((s) => entry(`/x-tend/services/${s.slug}`, 0.7)),
    entry("/x-tend/resources", 0.6),
    ...resources.map((r) => entry(`/x-tend/resources/${r.slug}`, 0.6)),
    entry("/x-tend/tests-and-testimonials", 0.7),
    entry("/x-tend/faq", 0.7),
    entry("/x-tend/where-to-buy", 0.8),
    entry("/x-tend/about", 0.6),
    entry("/x-tend/contact", 0.7),
    entry("/x-tend/request-a-quote", 0.8),
    entry("/privacy", 0.2, "yearly"),
    entry("/terms", 0.2, "yearly"),
  ];
}
