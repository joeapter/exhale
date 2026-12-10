import type { Retreat, RetreatFaq, RetreatPackage } from "@prisma/client";
import { formatRetreatPrice, retreatPriceFrom, retreatWhen } from "@/lib/featured-retreat";
import { INCLUDED, NOT_INCLUDED, type MoroccoTrip } from "@/lib/morocco";

export type TripRecord = Retreat & { packages: RetreatPackage[]; faqs: RetreatFaq[] };

export function toMoroccoTrip(r: TripRecord): MoroccoTrip {
  const priceMinor = retreatPriceFrom(r);
  return {
    slug: r.slug,
    title: r.title,
    tagline: r.tagline,
    when: retreatWhen(r),
    price: priceMinor ? formatRetreatPrice(priceMinor, r.currency) : null,
    status: r.status === "PUBLISHED" || r.status === "SOLD_OUT" ? r.status : "INTEREST",
    heroImage: r.heroImage,
    inclusions: r.inclusions.length > 0 ? r.inclusions : INCLUDED,
    exclusions: r.exclusions.length > 0 ? r.exclusions : NOT_INCLUDED,
    faqs: r.faqs.map((f) => ({ question: f.question, answer: f.answer })),
  };
}
