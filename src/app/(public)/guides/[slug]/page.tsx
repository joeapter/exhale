import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getGuide, getRelatedGuides, guides } from "@/lib/guides";
import { breadcrumbSchema, guideSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.metaTitle,
      description: guide.description,
      type: "article",
      url: `/guides/${guide.slug}`,
      modifiedTime: guide.updated,
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = getRelatedGuides(guide);

  return (
    <>
      {/* The FAQPage block is the point of this page: it lets search engines
          and AI assistants quote an individual answer verbatim. */}
      <JsonLd data={guideSchema(guide)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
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
            <Link href="/guides" className="label-sm text-[#B89080]">
              Guides
            </Link>
          </div>
          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "var(--color-espresso)",
              maxWidth: "20ch",
            }}
          >
            {guide.title}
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
            {guide.intro}
          </p>
        </div>
      </section>

      {/* Q&As */}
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
            {guide.qas.map((qa, i) => (
              <article
                key={i}
                className="py-8"
                style={{ borderTop: "1px solid var(--border-warm)" }}
              >
                <h2
                  style={{
                    fontFamily: "Cormorant Garamond, Georgia, serif",
                    fontWeight: 400,
                    fontSize: "clamp(1.25rem, 2vw, 1.5rem)",
                    color: "var(--color-espresso)",
                    lineHeight: 1.3,
                    marginBottom: "1rem",
                  }}
                >
                  {qa.q}
                </h2>
                <p
                  style={{
                    fontFamily: "Jost, system-ui, sans-serif",
                    fontWeight: 300,
                    fontSize: "0.9375rem",
                    lineHeight: 1.85,
                    color: "var(--color-taupe)",
                  }}
                >
                  {qa.a}
                </p>
              </article>
            ))}

            {/* Soft CTA — never mid-guide, so the answers read as answers */}
            <div
              className="mt-14 p-8"
              style={{
                border: "1px solid var(--border-warm)",
                background: "rgba(250,247,242,0.6)",
              }}
            >
              <p className="label-sm text-[#B89080] mb-3">EXHALE</p>
              <p
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontWeight: 300,
                  fontSize: "clamp(1.375rem, 2.4vw, 1.75rem)",
                  lineHeight: 1.3,
                  color: "var(--color-espresso)",
                  marginBottom: "1rem",
                }}
              >
                Two nights, women only, and nothing asked of you.
              </p>
              <p
                style={{
                  fontFamily: "Jost, system-ui, sans-serif",
                  fontWeight: 300,
                  fontSize: "0.9375rem",
                  lineHeight: 1.8,
                  color: "var(--color-taupe)",
                  marginBottom: "1.75rem",
                }}
              >
                The kashrus, the food and the accommodation are handled. There is no
                programme you have to attend.
              </p>
              <Link
                href="/retreat"
                className="inline-flex items-center px-7 py-3.5 transition-all duration-300"
                style={{
                  fontFamily: "Jost, system-ui, sans-serif",
                  fontWeight: 400,
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  background: "var(--color-espresso)",
                  color: "var(--color-warm-white)",
                }}
              >
                See the retreat
              </Link>
            </div>

            {related.length > 0 && (
              <div className="mt-16">
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="h-px w-5 block"
                    style={{ background: "var(--color-clay)", opacity: 0.5 }}
                  />
                  <span className="label-sm text-[#B89080]">Related</span>
                </div>
                <ul className="flex flex-col gap-4">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/guides/${r.slug}`}
                        style={{
                          fontFamily: "Cormorant Garamond, Georgia, serif",
                          fontWeight: 400,
                          fontSize: "1.125rem",
                          color: "var(--color-espresso)",
                        }}
                      >
                        {r.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
