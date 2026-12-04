import type { MetadataRoute } from "next";
import { resolveSiteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = resolveSiteUrl();
  const baseOrigin = siteUrl
    ? siteUrl.origin
    : "https://the-hedgehog-cafe.example";

  return [
    {
      url: `${baseOrigin}/`,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
