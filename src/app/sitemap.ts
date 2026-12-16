import type { MetadataRoute } from "next";
import { SITE, absoluteUrl } from "@/lib/site";
import { SOLUTIONS } from "@/lib/solutions";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { BLOG_POSTS } from "@/lib/blog";

const lastModified = new Date(SITE.lastUpdated);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/casos-de-exito"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/blog"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/calculadora-costo-software"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/politica-de-privacidad"),
      lastModified: new Date("2026-12-15"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...SOLUTIONS.map((s) => ({
      url: absoluteUrl(s.href),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...CASE_STUDIES.map((c) => ({
      url: absoluteUrl(`/casos-de-exito/${c.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...BLOG_POSTS.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
