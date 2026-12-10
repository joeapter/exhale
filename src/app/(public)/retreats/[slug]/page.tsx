import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDateRange, retreatNights, formatCurrency } from "@/lib/utils";
import JsonLd from "@/components/JsonLd";
import { retreatEventSchema } from "@/lib/seo";
import { toMoroccoTrip } from "@/lib/trip-page";
import MoroccoTripPage from "@/components/morocco/MoroccoTripPage";

type Props = { params: Promise<{ slug: string }> };

type ItineraryDay = { day: number; title: string; activities: string[] };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const retreat = await prisma.retreat.findUnique({
    where: { slug },
    select: { title: true, overview: true, startDate: true, seoTitle: true, seoDescription: true },
  });
  if (!retreat) return { title: "Retreat Not Found" };
  if (retreat.seoTitle) {
    return {
      title: retreat.seoTitle,
      description: retreat.seoDescription ?? undefined,
      alternates: { canonical: `/retreats/${slug}` },
    };
  }
  return {
    title: `${retreat.title} — ${retreat.startDate.getFullYear()}`,
    description: retreat.overview.substring(0, 160),
    alternates: { canonical: `/retreats/${slug}` },
  };
}

export default async function RetreatDetailPage({ params }: Props) {
  const { slug } = await params;

  const retreat = await prisma.retreat.findUnique({
    where: { slug },
    include: {
      packages: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
      faqs: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!retreat || retreat.status === "DRAFT") notFound();
  if (retreat.pageDesign === "morocco") {
    if (!["INTEREST", "PUBLISHED", "SOLD_OUT"].includes(retreat.status)) notFound();
    return <MoroccoTripPage trip={toMoroccoTrip(retreat)} />;
  }

  const isSoldOut =
    retreat.status !== "PUBLISHED" ||
    retreat.spotsRemaining === 0 ||
    retreat.startDate <= new Date();
  const nights = retreatNights(retreat.startDate, retreat.endDate);
  const itinerary = (retreat.itinerary as ItineraryDay[] | null) ?? [];
  const lowestPrice = retreat.packages.length
    ? Math.min(...retreat.packages.map((p) => p.fullPrice))
    : null;

  return (
    <>
      <JsonLd
        data={retreatEventSchema({
          slug: retreat.slug,
          title: retreat.title,
          description: retreat.overview,
          location: retreat.location,
          startDate: retreat.startDate,
          endDate: retreat.endDate,
          status: isSoldOut ? "SOLD_OUT" : "PUBLISHED",
          lowestPrice,
        })}
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden grain-overlay"
        style={{
          background: "var(--page-hero-bg)",
          paddingTop: "calc(var(--section) + 5rem)",
          paddingBottom: "var(--section)",
          minHeight: "70vh",
          display: "flex",
          alignItems: "flex-end",
        }}
      >
        <div className="absolute inset-0" aria-hidden>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", background: "var(--page-hero-wash)" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(180deg, transparent 0%, var(--overlay-dark) 100%)" }} />
        </div>

        <div
          className="relative z-10 w-full max-w-[1180px] mx-auto"
          style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
        >
          <div className="flex items-center gap-2 mb-8">
            <Link href="/retreats" className="label-sm text-[#B89080] hover:text-[#7A6A5A] transition-colors">
              Retreats
            </Link>
            <span className="label-sm text-[#C9BAA8]">·</span>
            <span className="label-sm text-[#9B8F84]">{retreat.title}</span>
          </div>

          <div className="label-sm text-[#B89080] mb-4">{retreat.location}</div>

          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(3rem, 7vw, 6rem)",
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              color: "var(--color-espresso)",
              marginBottom: "0.75rem",
            }}
          >
            {retreat.title}
          </h1>

          {retreat.tagline && (
            <p
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontStyle: "italic",
                fontWeight: 300,
                fontSize: "clamp(1.25rem, 2.5vw, 2rem)",
                color: "rgba(61,46,34,0.7)",
                marginBottom: "1.75rem",
              }}
            >
              {retreat.tagline}
            </p>
          )}

          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <div>
              <div className="label-sm text-[#9B8F84]">Dates</div>
              <div style={{ fontFamily: "Jost, system-ui, sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "var(--color-espresso)" }}>
                {retreat.dateLabel?.trim() || formatDateRange(retreat.startDate, retreat.endDate)}
              </div>
            </div>
            <div>
              <div className="label-sm text-[#9B8F84]">Duration</div>
              <div style={{ fontFamily: "Jost, system-ui, sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "var(--color-espresso)" }}>
                {nights} nights
              </div>
            </div>
            <div>
              <div className="label-sm text-[#9B8F84]">Group</div>
              <div style={{ fontFamily: "Jost, system-ui, sans-serif", fontWeight: 300, fontSize: "0.9375rem", color: "var(--color-espresso)" }}>
                Up to {retreat.capacity} women
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content + sidebar */}
      <section
        style={{
          background: "var(--color-linen)",
          paddingTop: "var(--section)",
          paddingBottom: "var(--section)",
        }}
      >
        <div
          className="max-w-[1180px] mx-auto grid md:grid-cols-12 gap-12 md:gap-16 items-start"
          style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
        >
          {/* Left — main content */}
          <div className="md:col-span-7 space-y-16">

            {/* Overview */}
            <div>
              <div className="flex items-center gap-3 mb-7">
                <span className="h-px w-5 block" style={{ background: "var(--color-clay)", opacity: 0.5 }} />
                <span className="label-sm text-[#B89080]">Overview</span>
              </div>
              <div className="prose-exhale space-y-4">
                {retreat.overview.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Itinerary */}
            {itinerary.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-7">
                  <span className="h-px w-5 block" style={{ background: "var(--color-clay)", opacity: 0.5 }} />
                  <span className="label-sm text-[#B89080]">Sample Itinerary</span>
                </div>
                <div className="space-y-0">
                  {itinerary.map((day, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-12 py-8"
                      style={{ borderTop: "1px solid var(--border-warm)" }}
                    >
                      <div className="col-span-3">
                        <div className="label-sm text-[#C9BAA8]">Day {day.day}</div>
                        <div
                          style={{
                            fontFamily: "Cormorant Garamond, Georgia, serif",
                            fontWeight: 400,
                            fontSize: "1.125rem",
                            color: "var(--color-espresso)",
                            marginTop: "0.25rem",
                          }}
                        >
                          {day.title}
                        </div>
                      </div>
                      <div className="col-span-9">
                        <ul className="space-y-1.5">
                          {day.activities.map((a, j) => (
                            <li
                              key={j}
                              style={{
                                fontFamily: "Jost, system-ui, sans-serif",
                                fontWeight: 300,
                                fontSize: "0.9rem",
                                color: "var(--color-taupe)",
                                lineHeight: 1.6,
                              }}
                            >
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                  <div style={{ borderTop: "1px solid var(--border-warm)" }} />
                </div>
              </div>
            )}

            {/* Accommodations */}
            {retreat.accommodations && (
              <div>
                <div className="flex items-center gap-3 mb-7">
                  <span className="h-px w-5 block" style={{ background: "var(--color-clay)", opacity: 0.5 }} />
                  <span className="label-sm text-[#B89080]">Accommodation</span>
                </div>
                <div className="prose-exhale">
                  {retreat.accommodations.split("\n\n").map((para, i) => (
                    <p key={i} style={{ marginTop: i > 0 ? "1.4em" : 0 }}>{para}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Dining */}
            {retreat.dining && (
              <div>
                <div className="flex items-center gap-3 mb-7">
                  <span className="h-px w-5 block" style={{ background: "var(--color-clay)", opacity: 0.5 }} />
                  <span className="label-sm text-[#B89080]">Dining</span>
                </div>
                <div className="prose-exhale">
                  {retreat.dining.split("\n\n").map((para, i) => (
                    <p key={i} style={{ marginTop: i > 0 ? "1.4em" : 0 }}>{para}</p>
                  ))}
                </div>
              </div>
            )}

            {/* What's included */}
            {retreat.inclusions.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-7">
                  <span className="h-px w-5 block" style={{ background: "var(--color-clay)", opacity: 0.5 }} />
                  <span className="label-sm text-[#B89080]">What&apos;s Included</span>
                </div>
                <ul className="space-y-3">
                  {retreat.inclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span
                        className="mt-2 shrink-0 block rounded-full"
                        style={{ width: "4px", height: "4px", background: "var(--color-clay)", opacity: 0.7 }}
                      />
                      <span
                        style={{
                          fontFamily: "Jost, system-ui, sans-serif",
                          fontWeight: 300,
                          fontSize: "0.9375rem",
                          color: "var(--color-taupe)",
                          lineHeight: 1.6,
                        }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                {retreat.exclusions.length > 0 && (
                  <div className="mt-6">
                    <p className="label-sm text-[#9B8F84] mb-3">Not included</p>
                    <ul className="space-y-2">
                      {retreat.exclusions.map((item, i) => (
                        <li
                          key={i}
                          style={{
                            fontFamily: "Jost, system-ui, sans-serif",
                            fontWeight: 300,
                            fontSize: "0.875rem",
                            color: "var(--color-taupe-light)",
                          }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* FAQs */}
            {retreat.faqs.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-7">
                  <span className="h-px w-5 block" style={{ background: "var(--color-clay)", opacity: 0.5 }} />
                  <span className="label-sm text-[#B89080]">Questions</span>
                </div>
                <div className="space-y-0">
                  {retreat.faqs.map((faq, i) => (
                    <div
                      key={i}
                      className="py-7"
                      style={{ borderTop: "1px solid var(--border-warm)" }}
                    >
                      <h3
                        style={{
                          fontFamily: "Cormorant Garamond, Georgia, serif",
                          fontWeight: 400,
                          fontSize: "1.125rem",
                          color: "var(--color-espresso)",
                          marginBottom: "0.625rem",
                        }}
                      >
                        {faq.question}
                      </h3>
                      <p
                        style={{
                          fontFamily: "Jost, system-ui, sans-serif",
                          fontWeight: 300,
                          fontSize: "0.9rem",
                          color: "var(--color-taupe)",
                          lineHeight: 1.75,
                        }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                  <div style={{ borderTop: "1px solid var(--border-warm)" }} />
                </div>
              </div>
            )}
          </div>

          {/* Right — sticky booking card */}
          <div className="md:col-span-4 md:col-start-9 md:sticky md:top-24">
            <div
              style={{
                background: "var(--color-sand)",
                border: "1px solid var(--border-warm)",
                boxShadow: "var(--shadow-soft)",
                padding: "2rem",
              }}
            >
              <div className="label-sm text-[#B89080] mb-5">Select Package</div>

              <div className="space-y-4 mb-8">
                {retreat.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    style={{ borderBottom: "1px solid var(--border-warm)", paddingBottom: "1rem" }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div
                          style={{
                            fontFamily: "Cormorant Garamond, Georgia, serif",
                            fontWeight: 400,
                            fontSize: "1.125rem",
                            color: "var(--color-espresso)",
                          }}
                        >
                          {pkg.name}
                        </div>
                        {pkg.description && (
                          <p
                            style={{
                              fontFamily: "Jost, system-ui, sans-serif",
                              fontWeight: 300,
                              fontSize: "0.8125rem",
                              color: "var(--color-taupe-light)",
                              lineHeight: 1.6,
                              marginTop: "0.25rem",
                            }}
                          >
                            {pkg.description}
                          </p>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <div
                          style={{
                            fontFamily: "Cormorant Garamond, Georgia, serif",
                            fontWeight: 300,
                            fontSize: "1.375rem",
                            color: "var(--color-espresso)",
                            lineHeight: 1,
                          }}
                        >
                          {formatCurrency(pkg.fullPrice)}
                        </div>
                        <div className="label-sm text-[#9B8F84] mt-0.5">
                          or {formatCurrency(pkg.depositAmount)} deposit
                        </div>
                        {pkg.available === 0 && (
                          <div className="label-sm mt-1" style={{ color: "var(--color-taupe-light)" }}>Sold out</div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {isSoldOut ? (
                <div className="text-center py-4">
                  <p className="label-sm text-[#9B8F84] mb-4" style={{ letterSpacing: "0.12em" }}>
                    {retreat.status === "INTEREST" ? "Bookings open soon" : "This retreat is fully booked"}
                  </p>
                  <Link
                    href="/contact"
                    className="label-md text-[#7A6A5A] border-b border-current pb-px hover:text-[#3D2E22] transition-colors"
                  >
                    {retreat.status === "INTEREST" ? "Register interest" : "Join the waitlist"}
                  </Link>
                </div>
              ) : (
                <>
                  <Link
                    href={`/register/${retreat.slug}`}
                    className="flex items-center justify-center w-full py-3.5 transition-all duration-300 mb-3"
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
                    Reserve My Place
                  </Link>
                  <p
                    className="text-center"
                    style={{
                      fontFamily: "Jost, system-ui, sans-serif",
                      fontWeight: 300,
                      fontSize: "0.75rem",
                      color: "var(--color-taupe-light)",
                    }}
                  >
                    Secure your place with a deposit or pay in full.
                    <br />
                    Any remaining balance is due at the end of the retreat.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/contact"
                className="label-sm text-[#9B8F84] hover:text-[#7A6A5A] transition-colors"
              >
                Questions? We&apos;re here.
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
