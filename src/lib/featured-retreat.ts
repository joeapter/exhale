import { cache } from "react";
import type { RetreatStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { FEATURED_RETREAT_KEY } from "@/lib/site-settings";
import { formatCurrency, formatDateRange } from "@/lib/utils";

/** Statuses that make a trip visible on the public site. */
export const PUBLIC_RETREAT_STATUSES: RetreatStatus[] = ["INTEREST", "PUBLISHED", "SOLD_OUT"];

const retreatInclude = {
  packages: { where: { isActive: true }, orderBy: { sortOrder: "asc" as const } },
  faqs: { orderBy: { sortOrder: "asc" as const } },
};

/**
 * The trip the site promotes as "upcoming": the one picked in
 * /admin/theme, or else the soonest upcoming public trip.
 */
export const getFeaturedRetreat = cache(async () => {
  try {
    const setting = await prisma.siteSettings.findUnique({ where: { key: FEATURED_RETREAT_KEY } });
    const pinnedId = setting?.value && setting.value !== "auto" ? setting.value : null;

    if (pinnedId) {
      const pinned = await prisma.retreat.findFirst({
        where: { id: pinnedId, status: { in: PUBLIC_RETREAT_STATUSES } },
        include: retreatInclude,
      });
      if (pinned) return pinned;
    }

    return await prisma.retreat.findFirst({
      where: { status: { in: PUBLIC_RETREAT_STATUSES }, startDate: { gt: new Date() } },
      orderBy: { startDate: "asc" },
      include: retreatInclude,
    });
  } catch (err) {
    console.error("getFeaturedRetreat failed:", err);
    return null;
  }
});

type DateFields = { startDate: Date; endDate: Date; dateLabel: string | null };
type PriceFields = { priceFrom: number | null; currency: string; packages?: { fullPrice: number }[] };

/** "May 2027" when a date label is set, otherwise the exact date range. */
export function retreatWhen(r: DateFields) {
  return r.dateLabel?.trim() || formatDateRange(r.startDate, r.endDate);
}

/** Lowest active package price, else the headline price; in minor units. */
export function retreatPriceFrom(r: PriceFields): number | null {
  const pkgPrices = (r.packages ?? []).map((p) => p.fullPrice).filter((n) => n > 0);
  if (pkgPrices.length > 0) return Math.min(...pkgPrices);
  return r.priceFrom ?? null;
}

export function formatRetreatPrice(amountMinor: number, currency: string) {
  if (currency === "ILS") return formatCurrency(amountMinor, "ILS");
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: amountMinor % 100 === 0 ? 0 : 2,
  }).format(amountMinor / 100);
}

/** Call-to-action wording for a trip's status. */
export function retreatCta(status: RetreatStatus | undefined | null) {
  return status === "INTEREST" ? "Register interest" : "Reserve a place";
}
