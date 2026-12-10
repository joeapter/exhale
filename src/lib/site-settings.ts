import { unstable_cache } from "next/cache";
import { cache } from "react";
import { prisma } from "@/lib/prisma";

export const SITE_THEMES = ["desert", "forest", "morocco"] as const;
export type SiteTheme = (typeof SITE_THEMES)[number];

export function parseSiteTheme(value: unknown): SiteTheme {
  return SITE_THEMES.includes(value as SiteTheme) ? (value as SiteTheme) : "desert";
}

export const getSiteTheme = unstable_cache(
  async (): Promise<SiteTheme> => {
    try {
      const setting = await prisma.siteSettings.findUnique({
        where: { key: "theme" },
      });
      return parseSiteTheme(setting?.value);
    } catch {
      return "desert";
    }
  },
  ["site-theme"],
  { revalidate: 60 }
);

export const getWhisperMode = cache(async (): Promise<boolean> => {
  try {
    const setting = await prisma.siteSettings.findUnique({
      where: { key: "whisper_mode" },
    });
    return setting?.value === "true";
  } catch {
    return false;
  }
});

// ── Featured trip ──
// SiteSettings "featured_retreat" holds a retreat id, or is absent / "auto"
// to feature the soonest upcoming public trip.
export const FEATURED_RETREAT_KEY = "featured_retreat";
