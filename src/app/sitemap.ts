import type { MetadataRoute } from "next";
import { navLinks, siteUrl } from "@/lib/site";

const lastModified = "2026-12-03";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...navLinks
      .filter((link) => link.href !== "/")
      .map((link) => ({
        url: new URL(link.href, siteUrl).toString(),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  ];
}
