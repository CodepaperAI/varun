import type { MetadataRoute } from "next";
import { pageSeo, realtor } from "@/lib/site-data";

const BUILD_DATE = new Date("2026-06-22");

function changeFreq(path: string): MetadataRoute.Sitemap[number]["changeFrequency"] {
  if (path === "/") return "weekly";
  if (path.startsWith("/homes-for-sale-") || path.startsWith("/sell-your-home-")) return "weekly";
  if (path.startsWith("/pre-construction-projects-")) return "weekly";
  if (path.startsWith("/realtor-")) return "monthly";
  if (path.startsWith("/communities/")) return "monthly";
  return "monthly";
}

function priorityFor(path: string, fallback: number): number {
  if (path === "/" || path === "/home-evaluation") return 1.0;
  if (path.startsWith("/sell-your-home-")) return 0.9;
  if (path.startsWith("/homes-for-sale-")) return 0.85;
  if (path.startsWith("/pre-construction-projects-")) return 0.8;
  if (path.startsWith("/realtor-")) return 0.7;
  return fallback;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return pageSeo.map((page) => ({
    url: `${realtor.baseUrl}${page.path === "/" ? "" : page.path}`,
    lastModified: BUILD_DATE,
    changeFrequency: changeFreq(page.path),
    priority: priorityFor(page.path, page.priority),
  }));
}
