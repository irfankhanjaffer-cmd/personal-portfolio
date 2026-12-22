"use client";

import { motion } from "framer-motion";

/**
 * Original editorial SVG diagram for E-Commerce Data Pipeline & Analytics Dashboard.
 * Clearly labeled "Illustration" — never presented as a real screenshot.
 */
export function EcommercePipelineIllustration() {
  return (
    <svg
      viewBox="0 0 800 480"
      className="h-full w-full bg-[#ECE9E2]"
      role="img"
      aria-label="Illustration of data flowing from Raw Data through Python Cleaning, PostgreSQL, and Power BI Dashboard"
    >
      {/* Subtle editorial grid */}
      <defs>
        <pattern id="ec-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="#111111"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="800" height="480" fill="url(#ec-grid)" />

      {/* Top label strip */}
      <text
        x="36"
        y="40"
        fill="#66645F"
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="2"
      >
        PIPELINE SCHEMATIC · PYTHON → SQL → POWER BI
      </text>
      <line x1="36" y1="54" x2="764" y2="54" stroke="#111111" strokeOpacity="0.14" />

      {/* Stage 1: Raw Data */}
      <g transform="translate(36, 96)">
        <rect
          width="148"
          height="196"
          fill="#F4F2ED"
          stroke="#111111"
          strokeWidth="1.2"
        />
        <text x="14" y="26" fill="#66645F" fontSize="10" fontFamily="monospace">
          01 / RAW DATA
        </text>
        <line x1="14" y1="36" x2="134" y2="36" stroke="#111111" strokeOpacity="0.15" />
        {/* Messy CSV rows */}
        {[58, 78, 98, 118, 138, 158, 174].map((y, idx) => (
          <g key={y}>
            <rect
              x="14"
              y={y}
              width={idx % 3 === 0 ? 48 : 34}
              height="6"
              fill={idx % 4 === 1 ? "#2F4BFF" : "#111111"}
              fillOpacity={idx % 4 === 1 ? 0.5 : 0.25}
            />
            <rect
              x="70"
              y={y}
              width={idx % 2 === 0 ? 52 : 36}
              height="6"
              fill="#111111"
              fillOpacity="0.15"
            />
          </g>
        ))}
      </g>

      {/* Connector 1 -> 2 */}
      <motion.line
        x1="184"
        y1="194"
        x2="218"
        y2="194"
        stroke="#2F4BFF"
        strokeWidth="2"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      />
      <polygon points="214,189 224,194 214,199" fill="#2F4BFF" />

      {/* Stage 2: Cleaning & EDA */}
      <g transform="translate(226, 96)">
        <rect
          width="156"
          height="196"
          fill="#F4F2ED"
          stroke="#111111"
          strokeWidth="1.2"
        />
        <text x="14" y="26" fill="#2F4BFF" fontSize="10" fontFamily="monospace">
          02 / CLEAN &amp; EDA
        </text>
        <line x1="14" y1="36" x2="142" y2="36" stroke="#111111" strokeOpacity="0.15" />
        <text x="14" y="56" fill="#111111" fontSize="10" fontFamily="monospace">
          Pandas · NumPy
        </text>
        {/* Organized scatter / filter nodes */}
        {[
          [32, 86], [56, 102], [80, 92], [104, 110], [128, 96],
          [38, 128], [62, 136], [88, 126], [116, 142], [134, 132],
          [44, 164], [72, 168], [98, 158], [124, 170],
        ].map(([cx, cy], idx) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={idx % 3 === 0 ? 4 : 2.8}
            fill={idx % 3 === 0 ? "#2F4BFF" : "#111111"}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 + idx * 0.03, duration: 0.3 }}
          />
        ))}
      </g>

      {/* Connector 2 -> 3 */}
      <motion.line
        x1="382"
        y1="194"
        x2="416"
        y2="194"
        stroke="#2F4BFF"
        strokeWidth="2"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.45 }}
      />
      <polygon points="412,189 422,194 412,199" fill="#2F4BFF" />

      {/* Stage 3: PostgreSQL */}
      <g transform="translate(424, 96)">
        <rect
          width="148"
          height="196"
          fill="#F4F2ED"
          stroke="#111111"
          strokeWidth="1.2"
        />
        <text x="14" y="26" fill="#66645F" fontSize="10" fontFamily="monospace">
          03 / POSTGRESQL
        </text>
        <line x1="14" y1="36" x2="134" y2="36" stroke="#111111" strokeOpacity="0.15" />
        {/* Cylinder icon + table rows */}
        <ellipse cx="74" cy="72" rx="34" ry="10" fill="none" stroke="#111111" strokeWidth="1.4" />
        <path
          d="M 40 72 L 40 112 A 34 10 0 0 0 108 112 L 108 72"
          fill="none"
          stroke="#111111"
          strokeWidth="1.4"
        />
        <path
          d="M 40 92 A 34 10 0 0 0 108 92"
          fill="none"
          stroke="#2F4BFF"
          strokeWidth="1.4"
        />
        <rect x="20" y="138" width="108" height="10" fill="#111111" fillOpacity="0.12" />
        <rect x="20" y="156" width="108" height="10" fill="#111111" fillOpacity="0.08" />
        <rect x="20" y="174" width="76" height="10" fill="#2F4BFF" fillOpacity="0.25" />
      </g>

      {/* Connector 3 -> 4 */}
      <motion.line
        x1="572"
        y1="194"
        x2="606"
        y2="194"
        stroke="#2F4BFF"
        strokeWidth="2"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.7 }}
      />
      <polygon points="602,189 612,194 602,199" fill="#2F4BFF" />

      {/* Stage 4: Power BI */}
      <g transform="translate(614, 96)">
        <rect
          width="150"
          height="196"
          fill="#111111"
        />
        <text x="14" y="26" fill="#F4F2ED" fontSize="10" fontFamily="monospace">
          04 / POWER BI
        </text>
        <line x1="14" y1="36" x2="136" y2="36" stroke="#F4F2ED" strokeOpacity="0.2" />
        {/* Stylized bar chart inside dashboard */}
        {[42, 68, 52, 88, 76, 108].map((h, i) => (
          <motion.rect
            key={i}
            x={18 + i * 20}
            y={170 - h}
            width="12"
            height={h}
            fill={i === 5 ? "#2F4BFF" : "#F4F2ED"}
            fillOpacity={i === 5 ? 1 : 0.75}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: `${24 + i * 20}px 170px` }}
            transition={{ duration: 0.45, delay: 0.75 + i * 0.06 }}
          />
        ))}
      </g>

      {/* Bottom schematic readout */}
      <line x1="36" y1="340" x2="764" y2="340" stroke="#111111" strokeOpacity="0.14" />
      <text x="36" y="372" fill="#111111" fontSize="11" fontFamily="monospace">
        EXTRACT · CLEAN · TRANSFORM
      </text>
      <text x="36" y="394" fill="#66645F" fontSize="11" fontFamily="monospace">
        Optimised SQL storage feeding interactive KPI &amp; customer insight reports
      </text>

      {/* Continuous subtle trend line across bottom */}
      <motion.path
        d="M 36 436 Q 180 412, 300 428 T 560 400 T 764 384"
        fill="none"
        stroke="#2F4BFF"
        strokeWidth="1.6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
      />
    </svg>
  );
}

/**
 * Original editorial SVG architecture illustration for MindTwin (In progress).
 * Clearly labeled "Illustration" and explicitly reflects planned scope.
 */
export function MindTwinIllustration() {
  return (
    <svg
      viewBox="0 0 800 480"
      className="h-full w-full bg-[#ECE9E2]"
      role="img"
      aria-label="Illustration of MindTwin planned architecture showing mood, sleep, and voice signals feeding a Digital Twin ML service and therapist alerts"
    >
      <defs>
        <pattern id="mt-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="#111111"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="800" height="480" fill="url(#mt-grid)" />

      <text
        x="36"
        y="40"
        fill="#66645F"
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="2"
      >
        PLANNED SYSTEM DIAGRAM · FINAL-YEAR PROJECT (IN PROGRESS)
      </text>
      <line x1="36" y1="54" x2="764" y2="54" stroke="#111111" strokeOpacity="0.14" />

      {/* Left: Three Signal Inputs */}
      {[
        { label: "MOOD LOGS", sub: "Daily check-in", y: 102 },
        { label: "SLEEP PATTERNS", sub: "Duration & regularity", y: 192 },
        { label: "VOICE TONE", sub: "Acoustic signal (planned)", y: 282 },
      ].map((node, i) => (
        <g key={node.label} transform={`translate(36, ${node.y})`}>
          <rect
            width="176"
            height="68"
            fill="#F4F2ED"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <text x="16" y="29" fill="#111111" fontSize="11" fontFamily="monospace">
            {node.label}
          </text>
          <text x="16" y="48" fill="#66645F" fontSize="10" fontFamily="monospace">
            {node.sub}
          </text>
          <motion.line
            x1="176"
            y1="34"
            x2="262"
            y2={226 - node.y}
            stroke="#111111"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
          />
        </g>
      ))}

      {/* Center: Digital Twin Engine (Concentric rings) */}
      <g transform="translate(400, 226)">
        <motion.circle
          r="102"
          fill="none"
          stroke="#111111"
          strokeOpacity="0.18"
          strokeDasharray="5 5"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        />
        <circle r="76" fill="#F4F2ED" stroke="#111111" strokeWidth="1.5" />
        <circle r="56" fill="none" stroke="#2F4BFF" strokeWidth="1.5" />
        <text
          y="-6"
          textAnchor="middle"
          fill="#111111"
          fontSize="12"
          fontFamily="monospace"
          letterSpacing="1"
        >
          DIGITAL TWIN
        </text>
        <text
          y="14"
          textAnchor="middle"
          fill="#2F4BFF"
          fontSize="10"
          fontFamily="monospace"
        >
          ML Engine (Planned)
        </text>
      </g>

      {/* Right: Outputs */}
      <motion.line
        x1="476"
        y1="202"
        x2="584"
        y2="148"
        stroke="#2F4BFF"
        strokeWidth="1.6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.4 }}
      />
      <motion.line
        x1="476"
        y1="250"
        x2="584"
        y2="304"
        stroke="#111111"
        strokeWidth="1.4"
        strokeOpacity="0.55"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.5 }}
      />

      <g transform="translate(584, 108)">
        <rect width="180" height="80" fill="#111111" />
        <text x="16" y="30" fill="#F4F1EA" fontSize="11" fontFamily="monospace">
          THERAPIST ALERTS
        </text>
        <text x="16" y="50" fill="#A3A1AD" fontSize="10" fontFamily="monospace">
          Crisis-risk · FCM (planned)
        </text>
        <rect x="16" y="62" width="44" height="4" fill="#2F4BFF" />
      </g>

      <g transform="translate(584, 264)">
        <rect
          width="180"
          height="80"
          fill="#F4F2ED"
          stroke="#111111"
          strokeWidth="1.2"
        />
        <text x="16" y="30" fill="#111111" fontSize="11" fontFamily="monospace">
          CARE WORKSPACE
        </text>
        <text x="16" y="50" fill="#66645F" fontSize="10" fontFamily="monospace">
          Notes · Schedule · Encrypted
        </text>
      </g>

      {/* Bottom waveform */}
      <line x1="36" y1="392" x2="764" y2="392" stroke="#111111" strokeOpacity="0.14" />
      <motion.path
        d="M 36 432 Q 110 404, 184 432 T 332 432 T 480 426 T 628 432 T 764 418"
        fill="none"
        stroke="#2F4BFF"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, delay: 0.25 }}
      />
      <text x="36" y="458" fill="#66645F" fontSize="10" fontFamily="monospace">
        FLUTTER · SQLITE · PROVIDER · FIREBASE FCM · ANDROID / IOS / WEB
      </text>
    </svg>
  );
}
