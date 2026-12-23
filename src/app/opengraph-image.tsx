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
          background: "linear-gradient(135deg, #F7F8FA 0%, #EEF2FF 100%)",
          color: "#0F172A",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "18px", color: "#3B5BDB", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {SITE_CONFIG.roleTitle}
          </span>
          <div
            style={{
              width: "48px", height: "48px", borderRadius: "12px",
              backgroundColor: "#0F172A", color: "#FFFFFF",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "20px", fontWeight: 700,
            }}
          >
            IK
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "90px", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 0.98 }}>
            {SITE_CONFIG.name}
          </div>
          <div style={{ fontSize: "28px", color: "#475569", maxWidth: "780px" }}>
            {SITE_CONFIG.heroLine}
          </div>
        </div>

        <div
          style={{
            display: "flex", justifyContent: "space-between",
            borderTop: "1px solid rgba(15,23,42,0.12)", paddingTop: "24px",
            fontSize: "18px", color: "#475569",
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
