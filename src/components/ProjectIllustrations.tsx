"use client";

import { motion } from "framer-motion";

/**
 * Clean monochrome Linear-style SVG schematic for E-Commerce Data Pipeline.
 * Clearly labeled "Illustration" — never presented as a real screenshot.
 */
export function EcommercePipelineIllustration() {
  return (
    <svg
      viewBox="0 0 800 460"
      className="h-full w-full bg-[#0F0F12]"
      role="img"
      aria-label="Illustration of data flowing from Raw Data through Python Cleaning, PostgreSQL, and Power BI Dashboard"
    >
      <defs>
        <pattern id="ln-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="460" fill="url(#ln-grid)" />

      <text x="36" y="42" fill="#8E8E93" fontSize="11" fontFamily="monospace" letterSpacing="1.6">
        DATA PIPELINE · PYTHON → POSTGRESQL → POWER BI
      </text>
      <line x1="36" y1="56" x2="764" y2="56" stroke="#FFFFFF" strokeOpacity="0.08" />

      {/* Stage 1 */}
      <g transform="translate(36, 98)">
        <rect width="150" height="196" rx="12" fill="#141417" stroke="#FFFFFF" strokeOpacity="0.12" />
        <text x="16" y="28" fill="#8E8E93" fontSize="10" fontFamily="monospace">01 / RAW DATA</text>
        <line x1="16" y1="40" x2="134" y2="40" stroke="#FFFFFF" strokeOpacity="0.08" />
        {[62, 84, 106, 128, 150, 170].map((y, idx) => (
          <g key={y}>
            <rect x="16" y={y} width={idx % 2 === 0 ? 52 : 36} height="5" rx="2.5" fill="#F5F5F7" fillOpacity={0.2 + (idx % 3) * 0.12} />
            <rect x="76" y={y} width={idx % 3 === 0 ? 52 : 38} height="5" rx="2.5" fill="#8E8E93" fillOpacity="0.22" />
          </g>
        ))}
      </g>

      <line x1="186" y1="196" x2="224" y2="196" stroke="#FFFFFF" strokeOpacity="0.28" strokeDasharray="4 4" />

      {/* Stage 2 */}
      <g transform="translate(226, 98)">
        <rect width="154" height="196" rx="12" fill="#141417" stroke="#FFFFFF" strokeOpacity="0.12" />
        <text x="16" y="28" fill="#F5F5F7" fontSize="10" fontFamily="monospace">02 / CLEAN &amp; EDA</text>
        <line x1="16" y1="40" x2="138" y2="40" stroke="#FFFFFF" strokeOpacity="0.08" />
        <text x="16" y="60" fill="#8E8E93" fontSize="10" fontFamily="monospace">Pandas · NumPy</text>
        {[
          [32, 92], [58, 110], [86, 98], [116, 118], [130, 94],
          [40, 138], [72, 148], [104, 132], [126, 154], [58, 168],
        ].map(([cx, cy], idx) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={idx === 2 || idx === 7 ? 4 : 2.8}
            fill={idx === 2 || idx === 7 ? "#2F6BFF" : "#F5F5F7"}
            fillOpacity={idx === 2 || idx === 7 ? 1 : 0.65}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 + idx * 0.04, duration: 0.35 }}
          />
        ))}
      </g>

      <line x1="380" y1="196" x2="422" y2="196" stroke="#FFFFFF" strokeOpacity="0.28" strokeDasharray="4 4" />

      {/* Stage 3 */}
      <g transform="translate(424, 98)">
        <rect width="148" height="196" rx="12" fill="#141417" stroke="#FFFFFF" strokeOpacity="0.12" />
        <text x="16" y="28" fill="#8E8E93" fontSize="10" fontFamily="monospace">03 / POSTGRESQL</text>
        <line x1="16" y1="40" x2="132" y2="40" stroke="#FFFFFF" strokeOpacity="0.08" />
        <ellipse cx="74" cy="76" rx="32" ry="9" fill="none" stroke="#F5F5F7" strokeOpacity="0.7" strokeWidth="1.4" />
        <path d="M 42 76 L 42 116 A 32 9 0 0 0 106 116 L 106 76" fill="none" stroke="#F5F5F7" strokeOpacity="0.7" strokeWidth="1.4" />
        <path d="M 42 96 A 32 9 0 0 0 106 96" fill="none" stroke="#2F6BFF" strokeWidth="1.5" />
        <rect x="20" y="144" width="108" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.12" />
        <rect x="20" y="162" width="78" height="7" rx="3.5" fill="#2F6BFF" fillOpacity="0.45" />
      </g>

      <line x1="572" y1="196" x2="612" y2="196" stroke="#FFFFFF" strokeOpacity="0.28" strokeDasharray="4 4" />

      {/* Stage 4 */}
      <g transform="translate(614, 98)">
        <rect width="150" height="196" rx="12" fill="#141417" stroke="#2F6BFF" strokeOpacity="0.55" />
        <text x="16" y="28" fill="#F5F5F7" fontSize="10" fontFamily="monospace">04 / POWER BI</text>
        <line x1="16" y1="40" x2="134" y2="40" stroke="#FFFFFF" strokeOpacity="0.08" />
        {[42, 68, 52, 88, 110].map((h, i) => (
          <motion.rect
            key={i}
            x={22 + i * 24}
            y={170 - h}
            width="13"
            height={h}
            rx="3"
            fill={i === 4 ? "#2F6BFF" : "#F5F5F7"}
            fillOpacity={i === 4 ? 1 : 0.65}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: `${28.5 + i * 24}px 170px` }}
            transition={{ duration: 0.45, delay: 0.25 + i * 0.06 }}
          />
        ))}
      </g>

      <line x1="36" y1="342" x2="764" y2="342" stroke="#FFFFFF" strokeOpacity="0.08" />
      <motion.path
        d="M 36 418 Q 180 390, 320 408 T 580 382 T 764 368"
        fill="none"
        stroke="#2F6BFF"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, delay: 0.2 }}
      />
      <text x="36" y="372" fill="#8E8E93" fontSize="11" fontFamily="monospace">
        EXTRACT · CLEAN · STORE · VISUALISE
      </text>
    </svg>
  );
}

/**
 * Clean monochrome Linear-style SVG schematic for MindTwin (In progress).
 */
export function MindTwinIllustration() {
  return (
    <svg
      viewBox="0 0 800 460"
      className="h-full w-full bg-[#0F0F12]"
      role="img"
      aria-label="Illustration of MindTwin planned architecture"
    >
      <defs>
        <pattern id="ln-mt-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="460" fill="url(#ln-mt-grid)" />

      <text x="36" y="42" fill="#8E8E93" fontSize="11" fontFamily="monospace" letterSpacing="1.6">
        PLANNED SYSTEM ARCHITECTURE · IN PROGRESS
      </text>
      <line x1="36" y1="56" x2="764" y2="56" stroke="#FFFFFF" strokeOpacity="0.08" />

      {[
        { label: "MOOD LOGS", sub: "Daily check-in", y: 98 },
        { label: "SLEEP DATA", sub: "Regularity signals", y: 186 },
        { label: "VOICE TONE", sub: "Planned audio input", y: 274 },
      ].map((n) => (
        <g key={n.label} transform={`translate(36, ${n.y})`}>
          <rect width="176" height="66" rx="12" fill="#141417" stroke="#FFFFFF" strokeOpacity="0.12" />
          <text x="16" y="29" fill="#F5F5F7" fontSize="11" fontFamily="monospace">{n.label}</text>
          <text x="16" y="47" fill="#8E8E93" fontSize="10" fontFamily="monospace">{n.sub}</text>
          <line x1="176" y1="33" x2="278" y2={220 - n.y} stroke="#FFFFFF" strokeOpacity="0.22" strokeDasharray="4 4" />
        </g>
      ))}

      <g transform="translate(400, 220)">
        <circle r="92" fill="none" stroke="#FFFFFF" strokeOpacity="0.1" strokeDasharray="4 5" />
        <circle r="72" fill="#141417" stroke="#2F6BFF" strokeWidth="1.6" />
        <text y="-6" textAnchor="middle" fill="#F5F5F7" fontSize="12" fontFamily="monospace">
          DIGITAL TWIN
        </text>
        <text y="14" textAnchor="middle" fill="#8E8E93" fontSize="10" fontFamily="monospace">
          ML Engine (Planned)
        </text>
      </g>

      <line x1="472" y1="200" x2="584" y2="144" stroke="#2F6BFF" strokeWidth="1.5" />
      <line x1="472" y1="240" x2="584" y2="296" stroke="#FFFFFF" strokeOpacity="0.25" />

      <g transform="translate(584, 108)">
        <rect width="180" height="74" rx="12" fill="#141417" stroke="#2F6BFF" strokeOpacity="0.55" />
        <text x="16" y="30" fill="#F5F5F7" fontSize="11" fontFamily="monospace">THERAPIST ALERTS</text>
        <text x="16" y="49" fill="#8E8E93" fontSize="10" fontFamily="monospace">Crisis-risk · FCM (planned)</text>
      </g>

      <g transform="translate(584, 260)">
        <rect width="180" height="74" rx="12" fill="#141417" stroke="#FFFFFF" strokeOpacity="0.12" />
        <text x="16" y="30" fill="#F5F5F7" fontSize="11" fontFamily="monospace">CARE WORKSPACE</text>
        <text x="16" y="49" fill="#8E8E93" fontSize="10" fontFamily="monospace">Notes · Schedule · Encrypted</text>
      </g>

      <line x1="36" y1="392" x2="764" y2="392" stroke="#FFFFFF" strokeOpacity="0.08" />
      <text x="36" y="424" fill="#8E8E93" fontSize="10" fontFamily="monospace">
        FLUTTER · SQLITE · PROVIDER · FIREBASE FCM · ANDROID / IOS / WEB
      </text>
    </svg>
  );
}
