import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";
import Analytics from "@/components/Analytics";
import "./globals.css";

export const metadata: Metadata = {
  // Required for OG images, canonicals and any relative metadata URL to
  // resolve absolutely. Without it Next throws on relative metadata fields.
  //
  // Deliberately NO `alternates.canonical` here: child routes inherit it,
  // which would make every page declare itself a duplicate of the homepage.
  // Each page sets its own.
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "EXHALE — Luxury Escapes for Women",
    template: "%s — EXHALE",
  },
  description:
    "Women-only luxury escapes in Israel. Rest, nourishment, stillness and beauty — with kashrus, accommodation and every meal arranged.",
  keywords: [
    "women's retreat Israel",
    "women only retreat",
    "kosher retreat Israel",
    "luxury glamping Israel",
    "exhale retreat",
  ],
  openGraph: {
    siteName: "EXHALE",
    locale: "en_IL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
