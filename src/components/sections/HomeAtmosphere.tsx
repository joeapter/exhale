import Image from "next/image";
import { getSiteImage } from "@/lib/site-images";

export default async function HomeAtmosphere({
  titleLine1,
  titleLine2,
}: {
  titleLine1: string;
  titleLine2: string;
}) {
  const src = await getSiteImage("atmosphere_home");

  return (
    <section className="relative overflow-hidden" aria-label="The place">

      {/* Full-bleed photo */}
      <div className="relative overflow-hidden" style={{ minHeight: "70vh" }}>
        <Image
          src={src}
          alt="Evening atmosphere"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "var(--image-overlay)",
          }}
          aria-hidden
        />

        {/* Centered text */}
        <div className="absolute inset-0 flex items-end justify-center pb-16 md:pb-24 z-10">
          <div className="text-center px-8">
            <h2
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontWeight: 300,
                fontSize: "clamp(2rem, 5vw, 4.5rem)",
                lineHeight: 1.1,
                color: "var(--color-warm-white)",
                letterSpacing: "-0.01em",
              }}
            >
              {titleLine1}
              <br />
              <em style={{ fontStyle: "italic", opacity: 0.85 }}>{titleLine2}</em>
            </h2>
          </div>
        </div>
      </div>

    </section>
  );
}
