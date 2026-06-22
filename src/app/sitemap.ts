import type { MetadataRoute } from "next";

import { categories } from "@/lib/categories";
import { getAllArticles } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const articles = await getAllArticles();
  const staticRoutes = [
    "",
    "/about",
    "/learn",
    "/archive",
    "/resources",
    "/contact",
    "/search",
    "/ai-assistant"
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.7
    })),
    ...categories.map((category) => ({
      url: `${baseUrl}${category.href}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8
    })),
    ...articles.map((article) => ({
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: new Date(article.updated || article.date),
      changeFrequency: "monthly" as const,
      priority: 0.75
    }))
  ];
}
