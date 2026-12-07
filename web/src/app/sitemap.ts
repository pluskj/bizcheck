import type { MetadataRoute } from "next";
import { WEEKLY_HOURS_PRESETS, REVENUE_PRESETS, SITE_URL } from "@/lib/biz";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about/`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/privacy/`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    ...WEEKLY_HOURS_PRESETS.map((h) => ({
      url: `${SITE_URL}/wage/${h}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...REVENUE_PRESETS.map((v) => ({
      url: `${SITE_URL}/vat/${v}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
