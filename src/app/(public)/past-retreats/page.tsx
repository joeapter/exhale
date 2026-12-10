import type { Metadata } from "next";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { formatDateRange } from "@/lib/utils";
import { parseArchiveMedia } from "@/lib/past-retreats";
import HomeTestimonials from "@/components/sections/HomeTestimonials";

export const metadata: Metadata = {
  alternates: { canonical: "/past-retreats" },
  title: "Past Retreats",
  description:
    "A look back at past EXHALE retreats, their settings, stories, and moments.",
};

export default async function PastRetreatsPage() {
  const retreats = await prisma.retreat.findMany({
    where: { archivePublished: true },
    orderBy: { startDate: "desc" },
    select: {
      id: true,
      title: true,
      location: true,
      startDate: true,
      endDate: true,
      archiveTheme: true,
      archiveHeroImage: true,
      archiveSummary: true,
      archiveQuote: true,
      archiveQuoteName: true,
      archiveMedia: true,
    },
  });

  return (
    <>
      <section
        style={{
          background: "var(--page-hero-bg)",
          paddingTop: "calc(var(--section) + 4rem)",
          paddingBottom: "var(--section-sm)",
        }}
      >
        <div
          className="max-w-[1180px] mx-auto"
          style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
        >
          <p className="label-sm theme-text-clay mb-6">The archive</p>
          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(3.5rem, 8vw, 7rem)",
              lineHeight: 0.95,
              color: "var(--color-espresso)",
            }}
          >
            Past
            <br />
            <em style={{ fontStyle: "italic" }}>retreats.</em>
          </h1>
          <p className="prose-exhale mt-8 max-w-md">
            Each EXHALE has its own atmosphere. These are the places, moments,
            and words that remain.
          </p>
        </div>
      </section>

      {retreats.length === 0 ? (
        <section
          className="text-center"
          style={{
            background: "var(--color-linen)",
            paddingTop: "var(--section)",
            paddingBottom: "var(--section)",
          }}
        >
          <p className="serif-italic text-2xl theme-text-taupe">
            Our first retreat story will be shared here soon.
          </p>
        </section>
      ) : (
        retreats.map((retreat) => {
          const media = parseArchiveMedia(retreat.archiveMedia);
          const hero =
            retreat.archiveHeroImage ?? media.find((item) => item.type === "image")?.url;

          return (
            <article key={retreat.id} data-theme={retreat.archiveTheme}>
              <section
                className="relative flex min-h-[76vh] items-end overflow-hidden"
                style={{ background: "var(--color-espresso)" }}
              >
                {hero && (
                  <Image
                    src={hero}
                    alt={`${retreat.title} at ${retreat.location}`}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(20,15,10,0.08) 15%, rgba(20,15,10,0.72) 100%)",
                  }}
                />
                <div
                  className="relative z-10 w-full max-w-[1180px] mx-auto grid gap-12 md:grid-cols-12 md:items-end"
                  style={{
                    padding: "var(--gutter)",
                    paddingBottom: "clamp(4rem, 8vw, 7rem)",
                  }}
                >
                  <div className="md:col-span-5">
                    <p
                      className="label-sm mb-5"
                      style={{ color: "rgba(253,250,246,0.75)" }}
                    >
                      {formatDateRange(retreat.startDate, retreat.endDate)} ·{" "}
                      {retreat.location}
                    </p>
                    <h2
                      style={{
                        fontFamily: "Cormorant Garamond, Georgia, serif",
                        fontWeight: 300,
                        fontSize: "clamp(3rem, 7vw, 6rem)",
                        lineHeight: 0.98,
                        color: "#FDFAF6",
                      }}
                    >
                      {retreat.title}
                    </h2>
                  </div>
                  {retreat.archiveQuote && (
                    <figure className="md:col-span-5 md:col-start-8">
                      <blockquote
                        style={{
                          fontFamily: "Cormorant Garamond, Georgia, serif",
                          fontStyle: "italic",
                          fontWeight: 300,
                          fontSize: "clamp(1.35rem, 2.5vw, 2rem)",
                          lineHeight: 1.45,
                          color: "#FDFAF6",
                        }}
                      >
                        &ldquo;{retreat.archiveQuote}&rdquo;
                      </blockquote>
                      {retreat.archiveQuoteName && (
                        <figcaption
                          className="label-sm mt-5"
                          style={{ color: "rgba(253,250,246,0.65)" }}
                        >
                          {retreat.archiveQuoteName}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>
              </section>

              <section
                style={{
                  background: "var(--color-linen)",
                  paddingTop: "var(--section)",
                  paddingBottom: "var(--section)",
                }}
              >
                <div
                  className="max-w-[1180px] mx-auto"
                  style={{
                    paddingLeft: "var(--gutter)",
                    paddingRight: "var(--gutter)",
                  }}
                >
                  {retreat.archiveSummary && (
                    <div className="grid md:grid-cols-12 mb-16 md:mb-24">
                      <p className="label-sm theme-text-clay md:col-span-3">
                        Looking back
                      </p>
                      <p
                        className="md:col-span-7 md:col-start-5"
                        style={{
                          fontFamily: "Cormorant Garamond, Georgia, serif",
                          fontWeight: 300,
                          fontSize: "clamp(1.75rem, 3.5vw, 3rem)",
                          lineHeight: 1.35,
                          color: "var(--color-espresso)",
                        }}
                      >
                        {retreat.archiveSummary}
                      </p>
                    </div>
                  )}

                  {media.length > 0 && (
                    <div className="grid gap-4 md:grid-cols-12">
                      {media.map((item, index) => (
                        <figure
                          key={`${item.url}-${index}`}
                          className={
                            index % 5 === 0
                              ? "md:col-span-7"
                              : index % 5 === 1
                                ? "md:col-span-5"
                                : "md:col-span-4"
                          }
                        >
                          <div
                            className="relative overflow-hidden"
                            style={{
                              aspectRatio: index % 5 === 0 ? "4 / 3" : "1 / 1",
                              background: "var(--color-sand)",
                            }}
                          >
                            {item.type === "video" ? (
                              <video
                                src={item.url}
                                controls
                                preload="metadata"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <Image
                                src={item.url}
                                alt={item.caption || `${retreat.title} memory`}
                                fill
                                sizes="(max-width: 768px) 100vw, 55vw"
                                className="object-cover"
                              />
                            )}
                          </div>
                          {item.caption && (
                            <figcaption className="label-sm theme-text-taupe-light mt-3">
                              {item.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </article>
          );
        })
      )}

      <HomeTestimonials />
    </>
  );
}

