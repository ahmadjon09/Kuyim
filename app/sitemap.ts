import type { MetadataRoute } from "next";
import { LOCALE_CODES, SITE_URL } from "@/lib/config/site";

// Static sitemap: har bir til uchun bosh sahifa + huquqiy sahifalar, hreflang bilan.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-26T00:00:00.000Z");
  const languagesFor = (path: string) =>
    Object.fromEntries(LOCALE_CODES.map((code) => [code, `${SITE_URL}/${code}${path}`]));

  return LOCALE_CODES.flatMap((code) => [
    {
      url: `${SITE_URL}/${code}/`,
      lastModified: now,
      alternates: { languages: languagesFor("/") },
    },
    {
      url: `${SITE_URL}/${code}/privacy/`,
      lastModified: now,
      alternates: { languages: languagesFor("/privacy/") },
    },
    {
      url: `${SITE_URL}/${code}/terms/`,
      lastModified: now,
      alternates: { languages: languagesFor("/terms/") },
    },
  ]);
}
