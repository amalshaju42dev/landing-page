import type { MetadataRoute } from "next";
import { absoluteUrl, navLinks } from "@/lib/site";

const lastModified = "2026-12-03";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl(),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...navLinks
      .filter((link) => link.href !== "/")
      .map((link) => ({
        url: absoluteUrl(link.href),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  ];
}
