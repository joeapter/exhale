import Link from "next/link";
import type { RetreatStatus } from "@prisma/client";
import { retreatNights } from "@/lib/utils";
import { retreatCta, retreatWhen } from "@/lib/featured-retreat";

type FeaturedSummary = {
  title: string;
  location: string;
  startDate: Date;
  endDate: Date;
  dateLabel: string | null;
  status: RetreatStatus;
};

export default function HomeRetreatCTA({ retreat }: { retreat: FeaturedSummary | null }) {
  const interestOnly = retreat?.status === "INTEREST";
  return (
    <section
      className="relative overflow-hidden grain-overlay"
      style={{
        background: "var(--upcoming-bg)",
        paddingTop: "var(--section)",
        paddingBottom: "var(--section)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background: "radial-gradient(ellipse 72% 70% at 72% 35%, var(--upcoming-glow) 0%, transparent 72%)",
        }}
      />

      <div
        className="relative z-10 max-w-[1180px] mx-auto"
        style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
      >
        <div className="max-w-lg">
          <div className="flex items-center gap-3 mb-9">
            <span className="h-px w-5 block" style={{ background: "var(--upcoming-accent)", opacity: 0.55 }} />
            <span className="label-sm" style={{ color: "var(--upcoming-accent)" }}>
              Upcoming
            </span>
          </div>

          <h2
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              lineHeight: 1.05,
              color: "var(--upcoming-text)",
              letterSpacing: "-0.01em",
              marginBottom: "1.25rem",
            }}
          >
            {retreat?.title ?? "EXHALE"}
            <br />
            <em style={{ fontStyle: "italic", opacity: 0.85 }}>
              {!retreat ? "New dates coming soon" : interestOnly ? "Coming soon" : "Your next retreat"}
            </em>
          </h2>

          <p
            style={{
              fontFamily: "Jost, system-ui, sans-serif",
              fontWeight: 300,
              fontSize: "0.9375rem",
              color: "var(--upcoming-text-muted)",
              lineHeight: 1.8,
              marginBottom: "0.5rem",
            }}
          >
            {retreat
              ? `${retreatWhen(retreat)} · ${retreatNights(retreat.startDate, retreat.endDate)} nights · ${retreat.location}`
              : "Join the mailing list or contact us for the next dates."}
          </p>

          <p
            style={{
              fontFamily: "Jost, system-ui, sans-serif",
              fontWeight: 300,
              fontSize: "0.9375rem",
              color: "var(--upcoming-text-muted)",
              lineHeight: 1.8,
              marginBottom: "3rem",
            }}
          >
            {!retreat
              ? "A few days to rest, reconnect, and exhale."
              : interestOnly
                ? "Register your interest. It's free and non-binding."
                : "A small group of women. Limited places."}
          </p>

          <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4">
            <Link
              href={retreat ? "/retreat" : "/retreats"}
              style={{
                fontFamily: "Jost, system-ui, sans-serif",
                fontWeight: 400,
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--upcoming-text)",
                borderBottom: "1px solid color-mix(in srgb, var(--upcoming-accent) 55%, transparent)",
                paddingBottom: "3px",
                transition: "border-color 0.3s ease",
              }}
            >
              {retreat ? retreatCta(retreat.status) : "Explore retreats"}
            </Link>
            <Link
              href="/retreat"
              style={{
                fontFamily: "Jost, system-ui, sans-serif",
                fontWeight: 300,
                fontSize: "0.8125rem",
                color: "var(--upcoming-accent)",
                opacity: 0.9,
                letterSpacing: "0.05em",
              }}
            >
              View details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
