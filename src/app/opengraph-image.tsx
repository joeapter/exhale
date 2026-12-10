import { ImageResponse } from "next/og";

export const alt = "EXHALE — women-only retreats in Israel";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Default share card. Matters more than usual here: the site spreads by being
 * pasted into WhatsApp groups, and a link with no preview image gets far fewer
 * opens. Kept dependency-free (no remote fonts or images) so it can never fail
 * to render at request time.
 */
export default function OpengraphImage() {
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
              fontSize: 76,
              lineHeight: 1.12,
              color: "#3D2E22",
              letterSpacing: "-0.02em",
              maxWidth: "900px",
            }}
          >
            Two nights of rest, for women who rarely get to stop.
          </div>
          <div
            style={{
              marginTop: "32px",
              fontSize: 28,
              lineHeight: 1.5,
              color: "#7A6A5A",
              maxWidth: "820px",
            }}
          >
            Women only. Mehadrin hashgacha. Nothing you have to attend.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 22,
            letterSpacing: "0.18em",
            color: "#9B8F84",
            textTransform: "uppercase",
          }}
        >
          Israel
        </div>
      </div>
    ),
    size
  );
}
