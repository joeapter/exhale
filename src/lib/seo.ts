import { getSiteUrl } from "@/lib/site-url";
import type { Guide } from "@/lib/guides";

export const ORG_NAME = "EXHALE";
/**
 * Exact name on the Google Business Profile listing
 * (store code 06652567808104993835). Kept identical to GBP on purpose —
 * name consistency between the listing and on-site schema is a local
 * ranking signal, so change both together or neither.
 */
export const ORG_NAME_GBP = "Exhale - Luxury Escapes for Women";
export const ORG_EMAIL = "hello@exhale.co.il";
export const ORG_PHONE = "+972-58-728-0062";
export const ORG_INSTAGRAM = "https://instagram.com/exhale.desert";

function abs(path = "") {
  return `${getSiteUrl()}${path}`;
}

/**
 * Organization + service-area, emitted once from the public layout.
 *
 * Modelled as an Organization rather than a LocalBusiness on purpose: retreats
 * run at rented venues, so there is no premises the public can visit and
 * claiming a street address would contradict the Google Business Profile.
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs("/#organization"),
    name: ORG_NAME_GBP,
    alternateName: ORG_NAME,
    url: abs("/"),
    email: ORG_EMAIL,
    telephone: ORG_PHONE,
    sameAs: [ORG_INSTAGRAM],
    areaServed: { "@type": "Country", name: "Israel" },
    description:
      "Women-only retreats in Israel. Two nights of rest, with kashrus, accommodation and meals arranged.",
    audience: {
      "@type": "Audience",
      audienceType: "Jewish women",
      geographicArea: { "@type": "Country", name: "Israel" },
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    url: abs("/"),
    name: ORG_NAME,
    publisher: { "@id": abs("/#organization") },
    inLanguage: "en",
  };
}

/**
 * FAQPage — the schema that lets Google and AI assistants lift a single
 * question and answer out of a page and quote it directly.
 */
export function faqPageSchema(
  qas: { q: string; a: string }[],
  { url, name }: { url: string; name: string }
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    name,
    url,
    inLanguage: "en",
    isPartOf: { "@id": abs("/#website") },
    publisher: { "@id": abs("/#organization") },
    mainEntity: qas.map((qa) => ({
      "@type": "Question",
      name: qa.q,
      acceptedAnswer: { "@type": "Answer", text: qa.a },
    })),
  };
}

export function guideSchema(guide: Guide) {
  const url = abs(`/guides/${guide.slug}`);
  return faqPageSchema(guide.qas, { url, name: guide.title });
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

/**
 * Event schema for a retreat, so upcoming dates can surface directly in search.
 * Offers are included only when a price is known.
 */
export function retreatEventSchema(retreat: {
  slug: string;
  title: string;
  description?: string | null;
  location: string;
  startDate: Date;
  endDate: Date;
  status: string;
  lowestPrice?: number | null;
}) {
  const url = abs(`/retreats/${retreat.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${url}#event`,
    name: retreat.title,
    url,
    startDate: retreat.startDate.toISOString(),
    endDate: retreat.endDate.toISOString(),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    description: retreat.description ?? undefined,
    location: {
      "@type": "Place",
      name: retreat.location,
      address: { "@type": "PostalAddress", addressCountry: "IL" },
    },
    organizer: { "@id": abs("/#organization") },
    ...(typeof retreat.lowestPrice === "number"
      ? {
          offers: {
            "@type": "Offer",
            url: abs(`/register/${retreat.slug}`),
            price: (retreat.lowestPrice / 100).toFixed(2),
            priceCurrency: "ILS",
            availability:
              retreat.status === "SOLD_OUT"
                ? "https://schema.org/SoldOut"
                : "https://schema.org/InStock",
          },
        }
      : {}),
  };
}
