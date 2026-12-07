import type { MetadataRoute } from "next";
import { SITE_URL, branches } from "@/lib/site";
import { blogPosts } from "@/lib/content/blog";
import { lastUpdated, staticRoutes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const contentDate = new Date(lastUpdated);

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
      lastModified: contentDate,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...branches.map((branch) => ({
      url: `${SITE_URL}/locations/${branch.slug}`,
      lastModified: contentDate,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.modified),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
