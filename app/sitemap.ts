import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business-config";
import { siteLocked } from "@/lib/access";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  if (siteLocked()) return [{ url: `${SITE_URL}/coming-soon`, lastModified: now, changeFrequency: "weekly", priority: 1 }];
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/booking`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/policies`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
