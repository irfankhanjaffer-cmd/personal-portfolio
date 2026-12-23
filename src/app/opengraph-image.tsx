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
          background:
            "linear-gradient(135deg, #060711 0%, #10132A 55%, #1A1038 100%)",
          color: "#F5F6FF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: "20px",
              color: "#00E5FF",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {SITE_CONFIG.roleTitle}
          </span>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background:
                "linear-gradient(135deg, #00E5FF 0%, #9B5CFF 50%, #FF4D7D 100%)",
              color: "#060711",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            IK
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "88px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 0.96,
              color: "#F5F6FF",
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div style={{ fontSize: "28px", color: "#A2A7C8", maxWidth: "820px" }}>
            {SITE_CONFIG.heroLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(0, 229, 255, 0.25)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#A2A7C8",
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
