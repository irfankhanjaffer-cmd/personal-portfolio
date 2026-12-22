import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/content/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#F4F2ED",
          color: "#111111",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#66645F",
            fontFamily: "sans-serif",
          }}
        >
          <span>{SITE_CONFIG.roleTitle}</span>
          <span style={{ color: "#2F4BFF" }}>IK</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "112px",
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              color: "#111111",
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#66645F",
              fontFamily: "sans-serif",
              maxWidth: "820px",
            }}
          >
            {SITE_CONFIG.heroLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(17,17,17,0.16)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#66645F",
            fontFamily: "sans-serif",
          }}
        >
          <span>B.Tech AI &amp; Data Science · CGPA 8.28</span>
          <span>Chennai · Co-Founder, Vmakitec</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
