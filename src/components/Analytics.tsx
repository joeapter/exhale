"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

/**
 * Google Analytics 4.
 *
 * Two deliberate departures from the copy-paste gtag snippet:
 *
 * 1. `send_page_view: false`. Payment links live at /pay/<token>, and that
 *    token is a bearer credential — it opens a real guest's reservation and
 *    payment form. GA's automatic page_view reports the full URL, which would
 *    put live tokens (and Stripe payment_intent ids from the 3DS return query)
 *    into Analytics, visible to anyone with report access. Instead we send
 *    page_view ourselves, from a sanitised path.
 *
 * 2. The admin area is not tracked at all. It is staff traffic, it would skew
 *    every report, and its URLs embed registration ids.
 */

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Strip anything credential-bearing out of a path before it leaves the browser. */
export function sanitisePath(pathname: string): string | null {
  if (pathname.startsWith("/admin")) return null;
  // /pay/<token> -> /pay/[token]
  if (pathname.startsWith("/pay/")) return "/pay/[token]";
  return pathname;
}

export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!GA_ID) return;
    const path = sanitisePath(pathname);
    if (!path) return;

    // Search params are intentionally never forwarded: the 3DS return carries
    // payment_intent and redirect_status, which we don't want in Analytics.
    window.gtag?.("event", "page_view", {
      page_path: path,
      page_location: `${window.location.origin}${path}`,
      page_title: document.title,
    });
  }, [pathname]);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      {/* beforeInteractive: this must define window.gtag and queue `config`
          BEFORE React hydrates, otherwise the page_view effect below can run
          first, find no gtag, and silently drop the landing-page view. It is
          inline and tiny, so there is no network cost to loading it early. */}
      <Script id="ga-init" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { send_page_view: false });
        `}
      </Script>
    </>
  );
}
