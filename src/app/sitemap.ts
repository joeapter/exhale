import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { guides } from "@/lib/guides";
import { getSiteUrl } from "@/lib/site-url";

// Retreats come and go, so don't let the sitemap go stale for long.
export const revalidate = 3600;

const STATIC_ROUTES: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1.0, freq: "weekly" },
  { path: "/retreat", priority: 0.9, freq: "weekly" },
  { path: "/retreats", priority: 0.9, freq: "weekly" },
  { path: "/guides", priority: 0.8, freq: "monthly" },
  { path: "/about", priority: 0.7, freq: "monthly" },
  { path: "/kashrus", priority: 0.7, freq: "monthly" },
  { path: "/faq", priority: 0.7, freq: "monthly" },
  { path: "/facilitators", priority: 0.6, freq: "monthly" },
  { path: "/past-retreats", priority: 0.5, freq: "monthly" },
  { path: "/contact", priority: 0.5, freq: "yearly" },
  { path: "/terms", priority: 0.2, freq: "yearly" },
  { path: "/privacy", priority: 0.2, freq: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const now = new Date();

  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));

  for (const guide of guides) {
    entries.push({
      url: `${base}/guides/${guide.slug}`,
      lastModified: new Date(guide.updated),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // A database hiccup must never fail the build — degrade to the static map.
  try {
    const retreats = await prisma.retreat.findMany({
      where: { status: { in: ["INTEREST", "PUBLISHED", "SOLD_OUT"] } },
      select: { slug: true, updatedAt: true, startDate: true },
      orderBy: { startDate: "asc" },
    });

    for (const retreat of retreats) {
      const upcoming = retreat.startDate > now;
      entries.push({
        url: `${base}/retreats/${retreat.slug}`,
        lastModified: retreat.updatedAt,
        changeFrequency: upcoming ? "weekly" : "yearly",
        priority: upcoming ? 0.9 : 0.4,
      });
      if (upcoming) {
        entries.push({
          url: `${base}/register/${retreat.slug}`,
          lastModified: retreat.updatedAt,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }
  } catch (err) {
    console.error("Sitemap: could not load retreats:", err);
  }

  return entries;
}
