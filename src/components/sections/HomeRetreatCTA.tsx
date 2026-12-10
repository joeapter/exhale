import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDateRange, retreatNights } from "@/lib/utils";

export default async function HomeRetreatCTA() {
  const retreat = await prisma.retreat.findFirst({
    where: {
      status: { in: ["PUBLISHED", "SOLD_OUT"] },
      startDate: { gt: new Date() },
    },
    orderBy: { startDate: "asc" },
    select: { title: true, location: true, startDate: true, endDate: true },
  });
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
              {retreat ? "Your next retreat" : "New dates coming soon"}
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
              ? `${formatDateRange(retreat.startDate, retreat.endDate)} · ${retreatNights(retreat.startDate, retreat.endDate)} nights · ${retreat.location}`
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
            {retreat ? "A small group of women. Limited places." : "A few days to rest, reconnect, and exhale."}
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
              {retreat ? "Reserve a place" : "Explore retreats"}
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
