"use client";

import { motion } from "framer-motion";

export function EcommercePipelineIllustration() {
  return (
    <svg
      viewBox="0 0 800 460"
      className="h-full w-full bg-[#F1F5F9]"
      role="img"
      aria-label="Illustration of data flowing from Raw Data through Python Cleaning, PostgreSQL, and Power BI"
    >
      <defs>
        <pattern id="lt-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#0F172A" strokeOpacity="0.045" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="460" fill="url(#lt-grid)" />

      <text x="36" y="42" fill="#475569" fontSize="11" fontFamily="monospace" letterSpacing="1.6">
        PYTHON → POSTGRESQL → POWER BI
      </text>
      <line x1="36" y1="56" x2="764" y2="56" stroke="#0F172A" strokeOpacity="0.1" />

      <g transform="translate(36, 98)">
        <rect width="150" height="196" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="16" y="28" fill="#475569" fontSize="10" fontFamily="monospace">01 RAW DATA</text>
        <line x1="16" y1="40" x2="134" y2="40" stroke="#E2E8F0" />
        {[62, 84, 106, 128, 150, 170].map((y, idx) => (
          <g key={y}>
            <rect x="16" y={y} width={idx % 2 === 0 ? 52 : 36} height="6" rx="3" fill="#CBD5E1" />
            <rect x="76" y={y} width={idx % 3 === 0 ? 52 : 38} height="6" rx="3" fill="#E2E8F0" />
          </g>
        ))}
      </g>

      <line x1="188" y1="196" x2="224" y2="196" stroke="#3B5BDB" strokeWidth="2" strokeDasharray="4 4" />

      <g transform="translate(226, 98)">
        <rect width="154" height="196" rx="14" fill="#FFFFFF" stroke="#3B5BDB" strokeOpacity="0.45" strokeWidth="1.4" />
        <text x="16" y="28" fill="#3B5BDB" fontSize="10" fontFamily="monospace">02 CLEAN &amp; EDA</text>
        <line x1="16" y1="40" x2="138" y2="40" stroke="#E2E8F0" />
        <text x="16" y="60" fill="#0F172A" fontSize="10" fontFamily="monospace">Pandas · NumPy</text>
        {[
          [32, 92], [58, 110], [86, 98], [116, 118], [130, 94],
          [40, 138], [72, 148], [104, 132], [126, 154], [58, 168],
        ].map(([cx, cy], idx) => (
          <motion.circle
            key={`${cx}-${cy}`} cx={cx} cy={cy}
            r={idx % 3 === 0 ? 4.2 : 3}
            fill={idx % 3 === 0 ? "#3B5BDB" : idx % 3 === 1 ? "#0F766E" : "#64748B"}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 + idx * 0.035 }}
          />
        ))}
      </g>

      <line x1="382" y1="196" x2="422" y2="196" stroke="#0F766E" strokeWidth="2" strokeDasharray="4 4" />

      <g transform="translate(424, 98)">
        <rect width="148" height="196" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeOpacity="0.45" strokeWidth="1.4" />
        <text x="16" y="28" fill="#0F766E" fontSize="10" fontFamily="monospace">03 POSTGRESQL</text>
        <line x1="16" y1="40" x2="132" y2="40" stroke="#E2E8F0" />
        <ellipse cx="74" cy="78" rx="32" ry="9" fill="none" stroke="#0F766E" strokeWidth="1.6" />
        <path d="M 42 78 L 42 118 A 32 9 0 0 0 106 118 L 106 78" fill="none" stroke="#0F766E" strokeWidth="1.6" />
        <path d="M 42 98 A 32 9 0 0 0 106 98" fill="none" stroke="#3B5BDB" strokeWidth="1.6" />
        <rect x="20" y="146" width="108" height="7" rx="3.5" fill="#E2E8F0" />
        <rect x="20" y="164" width="78" height="7" rx="3.5" fill="#0F766E" fillOpacity="0.35" />
      </g>

      <line x1="574" y1="196" x2="612" y2="196" stroke="#0F172A" strokeWidth="2" strokeDasharray="4 4" />

      <g transform="translate(614, 98)">
        <rect width="150" height="196" rx="14" fill="#0F172A" />
        <text x="16" y="28" fill="#FFFFFF" fontSize="10" fontFamily="monospace">04 POWER BI</text>
        <line x1="16" y1="40" x2="134" y2="40" stroke="#FFFFFF" strokeOpacity="0.14" />
        {[
          { h: 46, c: "#64748B" },
          { h: 72, c: "#60A5FA" },
          { h: 54, c: "#94A3B8" },
          { h: 90, c: "#2DD4BF" },
          { h: 112, c: "#FFFFFF" },
        ].map((bar, i) => (
          <motion.rect
            key={i}
            x={22 + i * 24}
            y={170 - bar.h}
            width="13"
            height={bar.h}
            rx="3.5"
            fill={bar.c}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: `${28.5 + i * 24}px 170px` }}
            transition={{ duration: 0.45, delay: 0.25 + i * 0.06 }}
          />
        ))}
      </g>

      <motion.path
        d="M 36 412 Q 180 384, 320 404 T 580 374 T 764 358"
        fill="none"
        stroke="#3B5BDB"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, delay: 0.2 }}
      />
      <text x="36" y="366" fill="#475569" fontSize="10" fontFamily="monospace">
        EXTRACT · CLEAN · STORE · VISUALISE
      </text>
    </svg>
  );
}

export function MindTwinIllustration() {
  return (
    <svg
      viewBox="0 0 800 460"
      className="h-full w-full bg-[#F1F5F9]"
      role="img"
      aria-label="Illustration of MindTwin planned AI architecture"
    >
      <defs>
        <pattern id="lt-mt-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#0F172A" strokeOpacity="0.045" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="460" fill="url(#lt-mt-grid)" />

      <text x="36" y="42" fill="#475569" fontSize="11" fontFamily="monospace" letterSpacing="1.6">
        PLANNED AI DIGITAL TWIN · IN PROGRESS
      </text>
      <line x1="36" y1="56" x2="764" y2="56" stroke="#0F172A" strokeOpacity="0.1" />

      {[
        { label: "MOOD LOGS", sub: "Daily state", y: 98, c: "#3B5BDB" },
        { label: "SLEEP DATA", sub: "Cycle signals", y: 186, c: "#0F766E" },
        { label: "VOICE TONE", sub: "Planned audio ML", y: 274, c: "#475569" },
      ].map((n) => (
        <g key={n.label} transform={`translate(36, ${n.y})`}>
          <rect width="176" height="66" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="16" y="29" fill={n.c} fontSize="11" fontFamily="monospace">{n.label}</text>
          <text x="16" y="47" fill="#64748B" fontSize="10" fontFamily="monospace">{n.sub}</text>
          <line x1="176" y1="33" x2="278" y2={220 - n.y} stroke={n.c} strokeOpacity="0.35" strokeDasharray="4 4" />
        </g>
      ))}

      <g transform="translate(400, 220)">
        <motion.circle
          r="94" fill="none" stroke="#3B5BDB" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="5 5"
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        />
        <circle r="72" fill="#FFFFFF" stroke="#3B5BDB" strokeWidth="2" />
        <text y="-6" textAnchor="middle" fill="#0F172A" fontSize="12" fontFamily="monospace">
          DIGITAL TWIN
        </text>
        <text y="14" textAnchor="middle" fill="#3B5BDB" fontSize="10" fontFamily="monospace">
          ML Engine (Planned)
        </text>
      </g>

      <line x1="472" y1="200" x2="584" y2="144" stroke="#0F766E" strokeWidth="1.8" />
      <line x1="472" y1="240" x2="584" y2="296" stroke="#475569" strokeWidth="1.5" />

      <g transform="translate(584, 108)">
        <rect width="180" height="74" rx="14" fill="#0F172A" />
        <text x="16" y="30" fill="#FFFFFF" fontSize="11" fontFamily="monospace">THERAPIST ALERTS</text>
        <text x="16" y="49" fill="#94A3B8" fontSize="10" fontFamily="monospace">Crisis-risk · FCM (planned)</text>
      </g>

      <g transform="translate(584, 260)">
        <rect width="180" height="74" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="16" y="30" fill="#0F172A" fontSize="11" fontFamily="monospace">CARE WORKSPACE</text>
        <text x="16" y="49" fill="#64748B" fontSize="10" fontFamily="monospace">Notes · Schedule · Encrypted</text>
      </g>

      <text x="36" y="424" fill="#475569" fontSize="10" fontFamily="monospace">
        FLUTTER · SQLITE · PROVIDER · FIREBASE FCM
      </text>
    </svg>
  );
}
