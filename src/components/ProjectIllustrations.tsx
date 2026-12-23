"use client";

import { motion } from "framer-motion";

/**
 * Colorful animated AI/data schematic for E-Commerce Data Pipeline & Analytics Dashboard.
 * Clearly labeled "Illustration" — not a real screenshot.
 */
export function EcommercePipelineIllustration() {
  return (
    <svg
      viewBox="0 0 800 480"
      className="h-full w-full bg-[#090B1A]"
      role="img"
      aria-label="Illustration of data flowing from Raw Data through Python Cleaning, PostgreSQL, and Power BI Dashboard"
    >
      <defs>
        <pattern id="ec-neon-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path
            d="M 36 0 L 0 0 0 36"
            fill="none"
            stroke="#00E5FF"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </pattern>
        <linearGradient id="ec-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="50%" stopColor="#9B5CFF" />
          <stop offset="100%" stopColor="#10F0A4" />
        </linearGradient>
      </defs>

      <rect width="800" height="480" fill="url(#ec-neon-grid)" />
      <circle cx="140" cy="180" r="140" fill="#00E5FF" fillOpacity="0.08" />
      <circle cx="640" cy="240" r="160" fill="#9B5CFF" fillOpacity="0.1" />

      <text x="36" y="42" fill="#A2A7C8" fontSize="11" fontFamily="monospace" letterSpacing="2">
        LIVE DATA PIPELINE · PYTHON → SQL → POWER BI
      </text>
      <line x1="36" y1="56" x2="764" y2="56" stroke="url(#ec-flow-grad)" strokeOpacity="0.5" />

      {/* Stage 1: Raw Data */}
      <g transform="translate(36, 98)">
        <rect width="148" height="196" rx="14" fill="#10132A" stroke="#FF4D7D" strokeOpacity="0.7" strokeWidth="1.4" />
        <text x="16" y="28" fill="#FF4D7D" fontSize="10" fontFamily="monospace">01 / RAW DATA</text>
        <line x1="16" y1="40" x2="132" y2="40" stroke="#F5F6FF" strokeOpacity="0.12" />
        {[62, 82, 102, 122, 142, 162].map((y, idx) => (
          <g key={y}>
            <rect x="16" y={y} width={idx % 2 === 0 ? 52 : 38} height="6" rx="3" fill="#FF4D7D" fillOpacity={0.35 + (idx % 3) * 0.2} />
            <rect x="74" y={y} width={idx % 3 === 0 ? 52 : 40} height="6" rx="3" fill="#A2A7C8" fillOpacity="0.3" />
          </g>
        ))}
      </g>

      <motion.line
        x1="186" y1="196" x2="220" y2="196"
        stroke="#00E5FF" strokeWidth="2.4" strokeDasharray="5 5"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
      />

      {/* Stage 2: Cleaning & EDA */}
      <g transform="translate(226, 98)">
        <rect width="156" height="196" rx="14" fill="#10132A" stroke="#00E5FF" strokeOpacity="0.75" strokeWidth="1.4" />
        <text x="16" y="28" fill="#00E5FF" fontSize="10" fontFamily="monospace">02 / CLEAN &amp; EDA</text>
        <line x1="16" y1="40" x2="140" y2="40" stroke="#F5F6FF" strokeOpacity="0.12" />
        <text x="16" y="60" fill="#F5F6FF" fontSize="10" fontFamily="monospace">Pandas · NumPy</text>
        {[
          [32, 92], [58, 112], [86, 98], [116, 120], [132, 94],
          [40, 140], [72, 150], [102, 134], [128, 156], [56, 170],
        ].map(([cx, cy], idx) => (
          <motion.circle
            key={`${cx}-${cy}`} cx={cx} cy={cy}
            r={idx % 2 === 0 ? 4.5 : 3.2}
            fill={idx % 3 === 0 ? "#00E5FF" : idx % 3 === 1 ? "#9B5CFF" : "#10F0A4"}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + idx * 0.04, duration: 0.35 }}
          />
        ))}
      </g>

      <motion.line
        x1="384" y1="196" x2="418" y2="196"
        stroke="#9B5CFF" strokeWidth="2.4" strokeDasharray="5 5"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}
      />

      {/* Stage 3: PostgreSQL */}
      <g transform="translate(424, 98)">
        <rect width="148" height="196" rx="14" fill="#10132A" stroke="#9B5CFF" strokeOpacity="0.75" strokeWidth="1.4" />
        <text x="16" y="28" fill="#9B5CFF" fontSize="10" fontFamily="monospace">03 / POSTGRESQL</text>
        <line x1="16" y1="40" x2="132" y2="40" stroke="#F5F6FF" strokeOpacity="0.12" />
        <ellipse cx="74" cy="76" rx="34" ry="10" fill="none" stroke="#9B5CFF" strokeWidth="1.8" />
        <path d="M 40 76 L 40 118 A 34 10 0 0 0 108 118 L 108 76" fill="none" stroke="#9B5CFF" strokeWidth="1.8" />
        <path d="M 40 97 A 34 10 0 0 0 108 97" fill="none" stroke="#00E5FF" strokeWidth="1.6" />
        <rect x="20" y="146" width="108" height="8" rx="4" fill="#9B5CFF" fillOpacity="0.32" />
        <rect x="20" y="164" width="84" height="8" rx="4" fill="#00E5FF" fillOpacity="0.4" />
      </g>

      <motion.line
        x1="574" y1="196" x2="608" y2="196"
        stroke="#10F0A4" strokeWidth="2.4" strokeDasharray="5 5"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.6 }}
      />

      {/* Stage 4: Power BI */}
      <g transform="translate(614, 98)">
        <rect width="150" height="196" rx="14" fill="#10132A" stroke="#10F0A4" strokeOpacity="0.8" strokeWidth="1.4" />
        <text x="16" y="28" fill="#10F0A4" fontSize="10" fontFamily="monospace">04 / POWER BI</text>
        <line x1="16" y1="40" x2="134" y2="40" stroke="#F5F6FF" strokeOpacity="0.12" />
        {[
          { h: 48, c: "#9B5CFF" },
          { h: 74, c: "#00E5FF" },
          { h: 56, c: "#FF4D7D" },
          { h: 92, c: "#00E5FF" },
          { h: 114, c: "#10F0A4" },
        ].map((bar, i) => (
          <motion.rect
            key={i}
            x={20 + i * 24}
            y={172 - bar.h}
            width="14"
            height={bar.h}
            rx="4"
            fill={bar.c}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: `${27 + i * 24}px 172px` }}
            transition={{ duration: 0.5, delay: 0.65 + i * 0.08 }}
          />
        ))}
      </g>

      {/* Bottom glowing signal curve */}
      <line x1="36" y1="344" x2="764" y2="344" stroke="#F5F6FF" strokeOpacity="0.12" />
      <text x="36" y="376" fill="#F5F6FF" fontSize="11" fontFamily="monospace">
        EXTRACT · CLEAN · TRANSFORM · VISUALISE
      </text>
      <motion.path
        d="M 36 436 Q 170 400, 310 426 T 570 392 T 764 374"
        fill="none"
        stroke="url(#ec-flow-grad)"
        strokeWidth="2.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, delay: 0.3 }}
      />
    </svg>
  );
}

/**
 * Colorful animated AI Digital Twin illustration for MindTwin (In progress).
 */
export function MindTwinIllustration() {
  return (
    <svg
      viewBox="0 0 800 480"
      className="h-full w-full bg-[#090B1A]"
      role="img"
      aria-label="Illustration of MindTwin planned AI Digital Twin architecture"
    >
      <defs>
        <pattern id="mt-neon-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#9B5CFF" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
        <linearGradient id="mt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="50%" stopColor="#9B5CFF" />
          <stop offset="100%" stopColor="#FF4D7D" />
        </linearGradient>
      </defs>

      <rect width="800" height="480" fill="url(#mt-neon-grid)" />
      <circle cx="400" cy="226" r="175" fill="#9B5CFF" fillOpacity="0.12" />

      <text x="36" y="42" fill="#A2A7C8" fontSize="11" fontFamily="monospace" letterSpacing="2">
        AI DIGITAL TWIN ARCHITECTURE · IN PROGRESS (PLANNED SCOPE)
      </text>
      <line x1="36" y1="56" x2="764" y2="56" stroke="url(#mt-grad)" strokeOpacity="0.5" />

      {[
        { label: "MOOD LOGS", sub: "Daily state", y: 102, c: "#00E5FF" },
        { label: "SLEEP DATA", sub: "Cycle signals", y: 192, c: "#9B5CFF" },
        { label: "VOICE TONE", sub: "Planned audio ML", y: 282, c: "#FF4D7D" },
      ].map((n, i) => (
        <g key={n.label} transform={`translate(36, ${n.y})`}>
          <rect width="176" height="68" rx="14" fill="#10132A" stroke={n.c} strokeWidth="1.4" strokeOpacity="0.8" />
          <text x="16" y="29" fill={n.c} fontSize="11" fontFamily="monospace">{n.label}</text>
          <text x="16" y="48" fill="#A2A7C8" fontSize="10" fontFamily="monospace">{n.sub}</text>
          <motion.line
            x1="176" y1="34" x2="274" y2={226 - n.y}
            stroke={n.c} strokeWidth="1.8" strokeDasharray="5 5"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.14 }}
          />
        </g>
      ))}

      {/* Rotating AI Digital Twin Core */}
      <g transform="translate(400, 226)">
        <motion.circle
          r="102" fill="none" stroke="url(#mt-grad)" strokeWidth="1.6" strokeDasharray="6 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle
          r="80" fill="#10132A" stroke="#9B5CFF" strokeWidth="2"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle r="58" fill="none" stroke="#00E5FF" strokeWidth="1.4" strokeOpacity="0.7" />
        <text y="-6" textAnchor="middle" fill="#F5F6FF" fontSize="12" fontFamily="monospace" letterSpacing="1">
          DIGITAL TWIN
        </text>
        <text y="14" textAnchor="middle" fill="#00E5FF" fontSize="10" fontFamily="monospace">
          ML Engine (Planned)
        </text>
      </g>

      <motion.line
        x1="480" y1="202" x2="584" y2="148"
        stroke="#FF4D7D" strokeWidth="2"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.4 }}
      />
      <motion.line
        x1="480" y1="250" x2="584" y2="304"
        stroke="#10F0A4" strokeWidth="2"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.5 }}
      />

      <g transform="translate(584, 108)">
        <rect width="180" height="80" rx="14" fill="#10132A" stroke="#FF4D7D" strokeWidth="1.5" />
        <text x="16" y="30" fill="#FF4D7D" fontSize="11" fontFamily="monospace">THERAPIST ALERTS</text>
        <text x="16" y="50" fill="#A2A7C8" fontSize="10" fontFamily="monospace">Crisis-risk · FCM (planned)</text>
        <rect x="16" y="62" width="52" height="4" rx="2" fill="#FF4D7D" />
      </g>

      <g transform="translate(584, 264)">
        <rect width="180" height="80" rx="14" fill="#10132A" stroke="#10F0A4" strokeWidth="1.5" />
        <text x="16" y="30" fill="#10F0A4" fontSize="11" fontFamily="monospace">CARE WORKSPACE</text>
        <text x="16" y="50" fill="#A2A7C8" fontSize="10" fontFamily="monospace">Notes · Schedule · Encrypted</text>
        <rect x="16" y="62" width="52" height="4" rx="2" fill="#10F0A4" />
      </g>

      <motion.path
        d="M 36 428 Q 112 396, 188 428 T 340 428 T 492 422 T 644 428 T 764 410"
        fill="none" stroke="url(#mt-grad)" strokeWidth="2.4" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 1.3, delay: 0.25 }}
      />
      <text x="36" y="458" fill="#A2A7C8" fontSize="10" fontFamily="monospace">
        FLUTTER · SQLITE · PROVIDER · FIREBASE FCM · ANDROID / IOS / WEB
      </text>
    </svg>
  );
}
