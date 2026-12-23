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
          backgroundColor: "#0B0B0D",
          color: "#F5F5F7",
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
              fontSize: "18px",
              color: "#8E8E93",
              letterSpacing: "0.08em",
            }}
          >
            {SITE_CONFIG.roleTitle}
          </span>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              backgroundColor: "#F5F5F7",
              color: "#0B0B0D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            IK
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "88px",
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.0,
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div style={{ fontSize: "28px", color: "#8E8E93", maxWidth: "780px" }}>
            {SITE_CONFIG.heroLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#8E8E93",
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
