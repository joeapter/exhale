import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { guides } from "@/lib/guides";
import { breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Straight answers for religious women in Israel on burnout, taking time away, going alone, kashrus away from home, and what a women's retreat actually involves.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "var(--page-hero-bg)",
          paddingTop: "calc(var(--section) + 4rem)",
          paddingBottom: "var(--section)",
        }}
      >
        <div className="absolute inset-0 grain-overlay" aria-hidden>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "50%",
              background: "var(--page-hero-wash)",
            }}
          />
        </div>
        <div
          className="relative z-10 max-w-[1180px] mx-auto"
          style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
        >
          <div className="flex items-center gap-3 mb-7">
            <span className="h-px w-5 block" style={{ background: "var(--accent-line)" }} />
            <span className="label-sm text-[#B89080]">Guides</span>
          </div>
          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "var(--color-espresso)",
            }}
          >
            Questions worth
            <br />
            <span style={{ fontStyle: "italic" }}>asking out loud</span>
          </h1>
          <p
            className="mt-6 max-w-xl"
            style={{
              fontFamily: "Jost, system-ui, sans-serif",
              fontWeight: 300,
              fontSize: "1rem",
              lineHeight: 1.8,
              color: "var(--color-taupe)",
            }}
          >
            Plain answers about being worn out, taking time away, and what a retreat
            actually involves. No shiur, no inspiration — just the things women ask
            before they decide.
          </p>
        </div>
      </section>

      {/* Guide list */}
      <section
        style={{
          background: "var(--color-linen)",
          paddingTop: "var(--section)",
          paddingBottom: "var(--section)",
        }}
      >
        <div
          className="max-w-[1180px] mx-auto"
          style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
        >
          <div className="max-w-2xl">
            {guides.map((guide, i) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="block py-8 group"
                style={{ borderTop: i === 0 ? "none" : "1px solid var(--border-warm)" }}
              >
                <span className="label-sm text-[#B89080]">{guide.eyebrow}</span>
                <h2
                  className="mt-3"
                  style={{
                    fontFamily: "Cormorant Garamond, Georgia, serif",
                    fontWeight: 400,
                    fontSize: "clamp(1.375rem, 2.4vw, 1.875rem)",
                    lineHeight: 1.2,
                    color: "var(--color-espresso)",
                  }}
                >
                  {guide.title}
                </h2>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: "Jost, system-ui, sans-serif",
                    fontWeight: 300,
                    fontSize: "0.9375rem",
                    lineHeight: 1.75,
                    color: "var(--color-taupe)",
                  }}
                >
                  {guide.intro}
                </p>
                <span
                  className="label-sm mt-4 inline-block border-b border-current pb-px"
                  style={{ color: "var(--color-taupe-light)" }}
                >
                  {guide.qas.length} questions
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
