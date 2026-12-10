type Experience = { number: string; title: string; body: string };

export default function HomeExperience({
  eyebrow,
  titleLine1,
  titleLine2,
  experiences,
}: {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  experiences: Experience[];
}) {
  return (
    <section
      style={{
        background: "var(--color-sand)",
        paddingTop: "var(--section)",
        paddingBottom: "var(--section)",
      }}
    >
      <div
        className="max-w-[1180px] mx-auto"
        style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
      >

        <div className="grid md:grid-cols-12 mb-14">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 mb-7">
              <span className="h-px w-5 block" style={{ background: "var(--color-clay)", opacity: 0.5 }} />
              <span className="label-sm theme-text-clay">{eyebrow}</span>
            </div>
            <h2
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontWeight: 300,
                fontSize: "clamp(2rem, 4vw, 3.25rem)",
                lineHeight: 1.1,
                color: "var(--color-espresso)",
              }}
            >
              {titleLine1}
              <br />
              <em style={{ fontStyle: "italic" }}>{titleLine2}</em>
            </h2>
          </div>
        </div>

        <div>
          {experiences.map((item) => (
            <div
              key={item.number}
              className="grid md:grid-cols-12 py-9"
              style={{ borderTop: "1px solid var(--border-warm)" }}
            >
              <div className="md:col-span-1 mb-3 md:mb-0">
                <span className="label-sm theme-text-stone" style={{ letterSpacing: "0.08em" }}>
                  {item.number}
                </span>
              </div>
              <div className="md:col-span-3 mb-2 md:mb-0 md:col-start-2">
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond, Georgia, serif",
                    fontWeight: 400,
                    fontSize: "clamp(1.25rem, 2vw, 1.625rem)",
                    color: "var(--color-espresso)",
                    lineHeight: 1.2,
                  }}
                >
                  {item.title}
                </h3>
              </div>
              <div className="md:col-span-6 md:col-start-6">
                <p
                  style={{
                    fontFamily: "Jost, system-ui, sans-serif",
                    fontWeight: 300,
                    fontSize: "0.9375rem",
                    lineHeight: 1.8,
                    color: "var(--color-taupe)",
                  }}
                >
                  {item.body}
                </p>
              </div>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border-warm)" }} />
        </div>
      </div>
    </section>
  );
}
