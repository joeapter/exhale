import Image from "next/image";

export default function HomeIntro({
  eyebrow,
  titleLine1,
  titleLine2,
  body1,
  body2,
  linkLabel,
  imageSrc,
}: {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  body1: string;
  body2: string;
  linkLabel: string;
  imageSrc?: string;
}) {
  return (
    <section
      style={{
        background: "var(--color-linen)",
        paddingTop: "var(--section)",
        paddingBottom: "var(--section)",
      }}
    >
      <div
        className="max-w-[1180px] mx-auto grid md:grid-cols-12 gap-y-16 md:gap-0 items-center"
        style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
      >
        {/* Left — photo */}
        <div className="md:col-span-5">
          <div
            className="relative overflow-hidden"
            style={{
              aspectRatio: "4/5",
              borderRadius: "2px",
            }}
          >
            <Image
              src={imageSrc ?? "/assets/7.webp"}
              alt="Forest retreat view"
              fill
              className="object-cover object-left"
              style={{ objectPosition: "left center" }}
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>

        {/* Right — copy */}
        <div className="md:col-span-6 md:col-start-7">
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-5 block" style={{ background: "var(--color-clay)", opacity: 0.5 }} />
            <span className="label-sm theme-text-clay">{eyebrow}</span>
          </div>

          <h2
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              lineHeight: 1.15,
              color: "var(--color-espresso)",
              marginBottom: "1.5rem",
            }}
          >
            {titleLine1}
            <br />
            <em style={{ fontStyle: "italic" }}>{titleLine2}</em>
          </h2>

          <p className="prose-exhale" style={{ maxWidth: "44ch", marginBottom: "1.4em" }}>
            {body1}
          </p>

          <p className="prose-exhale" style={{ maxWidth: "44ch", marginBottom: "2rem" }}>
            {body2}
          </p>

          <a
            href="/about"
            className="label-md theme-text-taupe theme-hover-espresso transition-colors duration-300"
            style={{ borderBottom: "1px solid var(--link-border)", paddingBottom: "2px" }}
          >
            {linkLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
