import { ImageResponse } from "next/og";
import { getGuide, guides } from "@/lib/guides";

export const alt = "EXHALE guide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

/**
 * Per-guide share card. Guides are the pages most likely to be pasted into a
 * WhatsApp group, so they carry the guide's own title rather than the generic
 * site card. No remote fonts or images, so it cannot fail at request time.
 */
export default async function GuideOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  const heading = guide?.title ?? "EXHALE";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F5EFE7",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "40px", height: "1px", background: "#B89080" }} />
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.32em",
              color: "#B89080",
              textTransform: "uppercase",
            }}
          >
            EXHALE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: heading.length > 44 ? 60 : 72,
              lineHeight: 1.15,
              color: "#3D2E22",
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            {heading}
          </div>
          {guide && (
            <div
              style={{
                marginTop: "28px",
                fontSize: 26,
                color: "#7A6A5A",
                maxWidth: "860px",
              }}
            >
              {`${guide.qas.length} questions, answered plainly.`}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.18em",
            color: "#9B8F84",
            textTransform: "uppercase",
          }}
        >
          Women-only escapes · Israel
        </div>
      </div>
    ),
    size
  );
}
