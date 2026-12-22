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
          backgroundColor: "#07070A",
          color: "#F4F1EA",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "9999px",
              backgroundColor: "#FF5C39",
              color: "#07070A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "20px",
            }}
          >
            IK
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#A3A1AD",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Signal from Noise
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div style={{ fontSize: "28px", color: "#6EE7F9" }}>
            {SITE_CONFIG.roleTitle}
          </div>
          <div style={{ fontSize: "24px", color: "#A3A1AD", maxWidth: "820px" }}>
            {SITE_CONFIG.heroLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#A3A1AD",
            borderTop: "1px solid rgba(244,241,234,0.12)",
            paddingTop: "24px",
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
