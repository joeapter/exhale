/**
 * Canonical public origin for the site.
 *
 * Lives in its own module (rather than in stripe.ts) so that pages, metadata,
 * sitemaps and JSON-LD can resolve absolute URLs without pulling the Stripe
 * SDK into their module graph.
 */
export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_URL) {
    return process.env.NEXT_PUBLIC_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}
