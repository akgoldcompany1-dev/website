import { SITE_URL } from "@/lib/site";
import { serviceContent } from "@/lib/content/services";
import { branchContent } from "@/lib/content/branches";
import { blogPosts } from "@/lib/content/blog";

/** Every indexable route, used by the sitemap and the internal-link checks. */
export const staticRoutes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/sell-gold-hyderabad", priority: 0.95, changeFrequency: "monthly" },
  { path: "/gold-buyers-in-hyderabad", priority: 0.9, changeFrequency: "monthly" },
  { path: "/old-gold-buyers-hyderabad", priority: 0.95, changeFrequency: "monthly" },
  { path: "/broken-gold-buyers-hyderabad", priority: 0.9, changeFrequency: "monthly" },
  { path: "/gold-jewellery-buyers-hyderabad", priority: 0.9, changeFrequency: "monthly" },
  { path: "/release-pledged-gold-hyderabad", priority: 0.85, changeFrequency: "monthly" },
  { path: "/gold-rate-today-hyderabad", priority: 0.85, changeFrequency: "daily" },
  { path: "/silver-buyers-in-hyderabad", priority: 0.9, changeFrequency: "monthly" },
  { path: "/doorstep-gold-buying-hyderabad", priority: 0.9, changeFrequency: "monthly" },
  { path: "/doorstep-silver-buying-hyderabad", priority: 0.85, changeFrequency: "monthly" },
  { path: "/locations", priority: 0.9, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
];

export const serviceRoutes = serviceContent.map((page) => page.slug);

export const branchRoutes = branchContent.map(
  (branch) => `/locations/${branch.slug}`,
);

export const blogRoutes = blogPosts.map((post) => `/blog/${post.slug}`);

export const allRoutes = [
  ...staticRoutes.map((route) => route.path),
  ...branchRoutes,
  ...blogRoutes,
];

/** Last content review date, used as sitemap lastModified. */
export const lastUpdated = "2026-12-22";

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path === "/" ? "" : path}`;
