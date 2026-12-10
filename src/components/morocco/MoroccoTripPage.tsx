import Link from "next/link";
import MoroccoImage from "@/components/morocco/MoroccoImage";
import MoroccoInterestForm from "@/components/morocco/MoroccoInterestForm";
import { whatsappHref } from "@/lib/contact";
import {
  MOROCCO,
  DESTINATIONS,
  HOTELS,
  HOTELS_PENDING_NOTE,
  CULINARY,
  FAQS,
  JOURNEY_COPY,
  ROUTE,
  type MoroccoTrip,
} from "@/lib/morocco";

// The "morocco" page design for a trip. Brochure content (destinations, route,
// culinary, FAQ) lives in src/lib/morocco.ts; the trip-specific facts (dates,
// price, inclusions, status) come from the retreat record in admin.

// ── Palette (page-specific, independent of the site theme) ──
const C = {
  ink: "#2B1D14",
  body: "#5C4636",
  muted: "#8A6A55",
  terracotta: "#B5643F",
  saffron: "#E2B67A",
  cream: "#FAF3EA",
  paper: "#F6EEE3",
  sand: "#EFE2D0",
  night: "#24170F",
};

const wrap = "max-w-[1180px] mx-auto";
const gutter = { paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" };

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-7">
      <span
        className="h-px w-6 block"
        style={{ background: light ? "rgba(243,220,192,0.55)" : "rgba(181,100,63,0.55)" }}
      />
      <span className="label-sm" style={{ color: light ? "rgba(243,220,192,0.75)" : C.terracotta }}>
        {children}
      </span>
    </div>
  );
}

function Heading({
  children,
  light,
  className,
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={className}
      style={{
        fontSize: "clamp(2.25rem, 5vw, 4rem)",
        lineHeight: 1.05,
        color: light ? C.cream : C.ink,
        marginBottom: "1.5rem",
      }}
    >
      {children}
    </h2>
  );
}

export default function MoroccoTripPage({ trip }: { trip: MoroccoTrip }) {
  const waHref = whatsappHref(
    `Hi! I'm interested in the EXHALE ${trip.title} journey (${trip.when}) and would love to hear more.`
  );
  const bookingOpen = trip.status === "PUBLISHED";
  const soldOut = trip.status === "SOLD_OUT";
  const primaryCta = bookingOpen
    ? { href: `/register/${trip.slug}`, label: "Reserve your place" }
    : { href: "#register", label: soldOut ? "Join the waiting list" : "Priority registration" };
  const faqs = trip.faqs.length > 0 ? [{ category: "Questions", items: trip.faqs }] : FAQS;

  return (
    <div style={{ background: C.paper }}>
      {/* ── 1. Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0" aria-hidden>
          <MoroccoImage src={trip.heroImage ?? MOROCCO.heroImage} alt="" priority tone={0} />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(36,23,15,0.6) 0%, rgba(36,23,15,0.25) 45%, rgba(36,23,15,0) 70%), linear-gradient(180deg, rgba(36,23,15,0.3) 0%, rgba(36,23,15,0.1) 40%, rgba(36,23,15,0.8) 100%)",
            }}
          />
        </div>

        <div
          className={`relative z-10 w-full ${wrap}`}
          style={{ ...gutter, paddingBottom: "clamp(4rem, 8vw, 7rem)", paddingTop: "8rem" }}
        >
          <Eyebrow light>EXHALE Journeys · {trip.when}</Eyebrow>
          <h1
            style={{
              fontSize: "clamp(4.5rem, 13vw, 11rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              color: C.cream,
              marginBottom: "clamp(1.5rem, 3vw, 2.25rem)",
            }}
          >
            {trip.title}.
            <br />
            <em style={{ fontSize: "0.55em", color: "rgba(250,243,234,0.88)" }}>Beyond the Ordinary.</em>
          </h1>
          <p
            className="serif-italic"
            style={{
              fontSize: "clamp(1.4rem, 2.6vw, 2.1rem)",
              lineHeight: 1.3,
              color: "rgba(250,243,234,0.88)",
              maxWidth: "30ch",
              marginBottom: "clamp(2.5rem, 5vw, 3.5rem)",
            }}
          >
            {trip.tagline ?? MOROCCO.tagline}
          </p>

          <div
            className="flex flex-wrap items-end gap-x-16 gap-y-8 pt-8"
            style={{ borderTop: "1px solid rgba(243,220,192,0.25)" }}
          >
            <dl className="flex flex-wrap gap-x-10 md:gap-x-12 gap-y-6">
              {[
                ["When", trip.when],
                ["Journey", MOROCCO.duration],
                ...(trip.price ? [["Price", trip.price]] : []),
                ["Flights", "Incl. from Tel Aviv"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label-xs mb-2" style={{ color: "rgba(243,220,192,0.6)" }}>{k}</dt>
                  <dd className="serif whitespace-nowrap" style={{ fontSize: "clamp(1.25rem, 2vw, 1.6rem)", color: C.cream }}>
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href={primaryCta.href}
                className="label-md px-8 py-4 transition-colors duration-300 hover:bg-[#C99A5B]"
                style={{ background: C.saffron, color: C.ink }}
              >
                {primaryCta.label}
              </Link>
              <a
                href="#itinerary"
                className="label-md"
                style={{ color: C.cream, borderBottom: "1px solid rgba(250,243,234,0.4)", paddingBottom: 3 }}
              >
                View the journey
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. The journey ──────────────────────────────────────── */}
      <section className="py-section" style={{ background: C.paper }}>
        <div className={`${wrap} grid md:grid-cols-12 gap-y-14 md:gap-x-10 items-center`} style={gutter}>
          <div className="md:col-span-6">
            <Eyebrow>The journey</Eyebrow>
            <Heading>
              Timeless beauty,
              <br />
              <em>extraordinary contrasts.</em>
            </Heading>
            <div className="prose-exhale" style={{ color: C.body, maxWidth: "46ch" }}>
              {JOURNEY_COPY.map((p) => (
                <p key={p} style={{ color: C.body }}>{p}</p>
              ))}
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/5", borderRadius: "999px 999px 2px 2px" }}>
              <MoroccoImage src={MOROCCO.introImage} alt="A riad courtyard in Morocco" tone={1} sizes="(max-width: 768px) 100vw, 40vw" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Destinations ─────────────────────────────────────── */}
      <section className="py-section" style={{ background: C.night }}>
        <div className={wrap} style={gutter}>
          <Eyebrow light>Destinations</Eyebrow>
          <Heading light>
            From the Sahara to the Atlantic,
            <br />
            <em>one unforgettable route.</em>
          </Heading>
        </div>

        <div className={`${wrap} mt-14 space-y-[clamp(4rem,8vw,7rem)]`} style={gutter}>
          {DESTINATIONS.map((d, i) => (
            <article key={d.name} className="grid md:grid-cols-12 gap-y-8 md:gap-x-10 items-center">
              <div className={`md:col-span-7 ${i % 2 ? "md:order-2 md:col-start-6" : ""}`}>
                <div className="relative overflow-hidden" style={{ aspectRatio: "3/2", borderRadius: 2 }}>
                  <MoroccoImage src={d.image} alt={d.name} tone={i} sizes="(max-width: 768px) 100vw, 58vw" />
                </div>
              </div>
              <div className={`md:col-span-4 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                <p className="label-xs" style={{ marginBottom: "1.0rem", color: C.saffron }}>
                  {String(i + 1).padStart(2, "0")} · {d.tagline}
                </p>
                <h3 style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)", color: C.cream, marginBottom: "1.25rem" }}>
                  {d.name}
                </h3>
                <p style={{ color: "rgba(243,220,192,0.72)", lineHeight: 1.85 }}>{d.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── 4. The route ────────────────────────────────────────── */}
      <section id="itinerary" className="py-section scroll-mt-16" style={{ background: C.paper }}>
        <div className={`${wrap} grid md:grid-cols-12 gap-y-10 md:gap-x-10`} style={gutter}>
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Eyebrow>The route</Eyebrow>
              <h2 style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)", lineHeight: 1.08, color: C.ink, marginBottom: "1.25rem" }}>
                {ROUTE.heading}
              </h2>
              <p className="label-sm" style={{ color: C.muted, marginBottom: "1.5rem" }}>
                {trip.when} · {MOROCCO.duration}
              </p>
              <div className="flex flex-col gap-4" style={{ maxWidth: "34ch" }}>
                {ROUTE.paragraphs.map((n) => (
                  <p key={n} style={{ color: C.body, fontSize: "0.9375rem" }}>{n}</p>
                ))}
                <p className="serif-italic" style={{ color: C.muted, fontSize: "1rem" }}>
                  {ROUTE.disclaimer}
                </p>
              </div>
            </div>
          </div>
          <div className="md:col-span-8">
            <ul style={{ borderTop: "1px solid rgba(43,29,20,0.14)" }}>
              {ROUTE.places.map((p) => (
                <li
                  key={p.name}
                  className="grid sm:grid-cols-[minmax(0,15rem)_1fr] gap-x-8 gap-y-1 py-5"
                  style={{ borderBottom: "1px solid rgba(43,29,20,0.14)" }}
                >
                  <h3 style={{ fontSize: "1.5rem", color: C.ink, lineHeight: 1.25, margin: 0 }}>
                    {p.name}
                  </h3>
                  <span style={{ color: C.body, fontSize: "0.9375rem", lineHeight: 1.7, paddingTop: "0.2rem" }}>
                    {p.note}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-10" style={{ background: C.sand, borderRadius: 2, padding: "2rem" }}>
              <p className="label-xs" style={{ color: C.terracotta, marginBottom: "1rem" }}>
                Along the way
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                {ROUTE.highlights.map((h) => (
                  <li key={h} className="flex gap-3" style={{ color: C.ink, fontSize: "0.9375rem" }}>
                    <span aria-hidden className="shrink-0 mt-[0.65em] w-1.5 h-1.5 rotate-45" style={{ background: C.terracotta }} />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Accommodations ───────────────────────────────────── */}
      <section className="py-section" style={{ background: C.sand }}>
        <div className={wrap} style={gutter}>
          <Eyebrow>Where we stay</Eyebrow>
          <Heading>
            Luxury <em>accommodations</em>
          </Heading>

          {HOTELS.length === 0 ? (
            <div
              className="mt-10 grid md:grid-cols-12 gap-8 items-center p-[clamp(2rem,5vw,4rem)]"
              style={{ border: "1px solid rgba(181,100,63,0.3)" }}
            >
              <p className="md:col-span-8 serif-italic" style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)", color: C.ink, lineHeight: 1.45 }}>
                {HOTELS_PENDING_NOTE}
              </p>
              <div className="md:col-span-3 md:col-start-10">
                <a
                  href="#register"
                  className="label-md"
                  style={{ color: C.terracotta, borderBottom: "1px solid rgba(181,100,63,0.45)", paddingBottom: 3 }}
                >
                  Be the first to know
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-12 grid md:grid-cols-3 gap-10">
              {HOTELS.map((h, i) => (
                <article key={h.name}>
                  <div className="relative overflow-hidden mb-6" style={{ aspectRatio: "4/5", borderRadius: 2 }}>
                    <MoroccoImage src={h.image} alt={h.name} tone={i + 1} sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <p className="label-xs" style={{ marginBottom: "0.5rem", color: C.terracotta }}>
                    {h.location} · {h.nights} {h.nights === 1 ? "night" : "nights"}
                  </p>
                  <h3 style={{ fontSize: "1.75rem", color: C.ink, marginBottom: "0.75rem" }}>{h.name}</h3>
                  <p style={{ color: C.body }}>{h.description}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── 6. Culinary ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-section" style={{ background: C.night }}>
        <div className={`${wrap} relative grid md:grid-cols-12 gap-y-14 md:gap-x-10 items-center`} style={gutter}>
          <div className="md:col-span-5">
            <div className="relative overflow-hidden" style={{ aspectRatio: "1/1", borderRadius: "50%" }}>
              <MoroccoImage src={MOROCCO.culinaryImage} alt="A Moroccan tagine table" tone={1} sizes="(max-width: 768px) 100vw, 40vw" />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Eyebrow light>The culinary experience</Eyebrow>
            <Heading light>{CULINARY.heading}</Heading>
            <div className="flex flex-col gap-5 mb-10">
              {CULINARY.paragraphs.map((p) => (
                <p key={p} style={{ color: "rgba(243,220,192,0.75)", lineHeight: 1.85 }}>{p}</p>
              ))}
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {CULINARY.highlights.map((h) => (
                <li key={h} className="flex gap-3" style={{ color: C.cream, fontSize: "0.9375rem" }}>
                  <span aria-hidden className="shrink-0 mt-[0.65em] w-1.5 h-1.5 rotate-45" style={{ background: C.saffron }} />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 7. Package inclusions ───────────────────────────────── */}
      <section className="py-section" style={{ background: C.paper }}>
        <div className={wrap} style={gutter}>
          <div className="text-center mb-14">
            <div className="inline-block"><Eyebrow>The package</Eyebrow></div>
            <p className="serif" style={{ fontSize: "clamp(3.5rem, 8vw, 6rem)", lineHeight: 1, color: C.ink }}>
              {trip.price ?? "Pricing soon"}
            </p>
            <p className="label-sm" style={{ marginTop: "1.0rem", color: C.muted }}>{MOROCCO.priceNote}</p>
            <p className="serif-italic" style={{ marginTop: "0.75rem", color: C.terracotta, fontSize: "1.35rem" }}>
              {MOROCCO.priceIncludes}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-px" style={{ background: "rgba(181,100,63,0.2)" }}>
            <div className="p-[clamp(2rem,4vw,3.5rem)]" style={{ background: C.paper }}>
              <h3 style={{ fontSize: "1.9rem", color: C.ink, marginBottom: "1.5rem" }}>What&apos;s included</h3>
              <ul className="space-y-3">
                {trip.inclusions.map((item) => (
                  <li key={item} className="flex gap-3" style={{ color: C.body }}>
                    <span aria-hidden style={{ color: C.terracotta }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-[clamp(2rem,4vw,3.5rem)]" style={{ background: C.paper }}>
              <h3 style={{ fontSize: "1.9rem", color: C.ink, marginBottom: "1.5rem" }}>Not included</h3>
              <ul className="space-y-3">
                {trip.exclusions.map((item) => (
                  <li key={item} className="flex gap-3" style={{ color: C.muted }}>
                    <span aria-hidden>–</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. FAQ ──────────────────────────────────────────────── */}
      <section className="py-section" style={{ background: C.sand }}>
        <div className={`${wrap} grid md:grid-cols-12 gap-y-10`} style={gutter}>
          <div className="md:col-span-4">
            <Eyebrow>Good to know</Eyebrow>
            <Heading>
              Questions <em>&amp; answers</em>
            </Heading>
            <p style={{ color: C.body, maxWidth: "30ch" }}>
              Something else on your mind?{" "}
              <a href={waHref} target="_blank" rel="noreferrer" style={{ color: C.terracotta, borderBottom: "1px solid rgba(181,100,63,0.4)" }}>
                Message us on WhatsApp
              </a>
              .
            </p>
          </div>
          <div className="md:col-span-8 space-y-12">
            {faqs.map((group) => (
              <div key={group.category}>
                <p className="label-sm" style={{ marginBottom: "0.75rem", color: C.terracotta }}>{group.category}</p>
                <div style={{ borderTop: "1px solid rgba(181,100,63,0.2)" }}>
                  {group.items.map((f) => (
                    <details key={f.question} className="group" style={{ borderBottom: "1px solid rgba(181,100,63,0.2)" }}>
                      <summary
                        className="flex items-baseline justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden"
                      >
                        <span className="serif" style={{ fontSize: "clamp(1.2rem, 1.8vw, 1.45rem)", color: C.ink }}>
                          {f.question}
                        </span>
                        <span aria-hidden className="transition-transform duration-300 group-open:rotate-45" style={{ color: C.terracotta, fontSize: "1.25rem" }}>
                          +
                        </span>
                      </summary>
                      <p className="pb-6 pr-10" style={{ color: C.body, maxWidth: "60ch" }}>{f.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. Priority registration ────────────────────────────── */}
      <section id="register" className="relative overflow-hidden py-section scroll-mt-16">
        <div className="absolute inset-0" aria-hidden>
          <MoroccoImage src={MOROCCO.registerImage} alt="" tone={0} />
          <div className="absolute inset-0" style={{ background: "rgba(36,23,15,0.82)" }} />
        </div>
        <div className={`${wrap} relative grid md:grid-cols-12 gap-y-12 md:gap-x-10`} style={gutter}>
          <div className="md:col-span-5">
            <Eyebrow light>{bookingOpen ? "Reserve your place" : soldOut ? "Waiting list" : "Priority registration"}</Eyebrow>
            <Heading light>
              {soldOut ? "Fully" : "Places are"}
              <br />
              <em>{soldOut ? "booked." : "limited."}</em>
            </Heading>
            <p style={{ color: "rgba(243,220,192,0.78)", maxWidth: "38ch", marginBottom: "2rem" }}>
              {bookingOpen
                ? "Choose your room and secure your place online. Questions first? We're a message away."
                : soldOut
                  ? "This journey is full. Join the waiting list and we'll contact you if a place opens up."
                  : "Register your interest today. It's free and non-binding. Priority registrants are the first to receive confirmed hotels, flights and payment terms, and the first invited to secure a place."}
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 label-md px-6 py-3.5 transition-colors duration-300 hover:bg-[rgba(243,220,192,0.12)]"
              style={{ color: C.cream, border: "1px solid rgba(243,220,192,0.4)" }}
            >
              Chat with us on WhatsApp
            </a>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            {bookingOpen ? (
              <div className="flex flex-col items-start gap-5" style={{ paddingTop: "1rem" }}>
                <p className="serif" style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)", color: C.cream, lineHeight: 1.2 }}>
                  Bookings are open.
                </p>
                <Link
                  href={`/register/${trip.slug}`}
                  className="label-md px-8 py-4 transition-colors duration-300 hover:bg-[#C99A5B]"
                  style={{ background: C.saffron, color: C.ink }}
                >
                  Reserve your place
                </Link>
              </div>
            ) : (
              <MoroccoInterestForm retreatSlug={trip.slug} tripName={`${trip.title} ${trip.when}`} />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
