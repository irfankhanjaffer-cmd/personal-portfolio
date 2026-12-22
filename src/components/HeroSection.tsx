"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { DotFieldCanvas } from "./DotFieldCanvas";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";
import { CountUpStat } from "./CountUpStat";

export function HeroSection() {
  const hasPortrait = Boolean(SITE_CONFIG.portrait);

  return (
    <section
      id="hero"
      className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
        {/* Left: Editorial Name & Value Proposition */}
        <div className="lg:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]"
          >
            {SITE_CONFIG.roleTitle}
          </motion.p>

          <LineReveal
            as="h1"
            immediate
            lines={["Irfan Khan J"]}
            className="font-serif text-[clamp(4rem,13vw,9.4rem)] font-normal leading-[0.88] tracking-[-0.03em] text-[#111111]"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-7 max-w-xl text-lg leading-[1.55] text-[#111111]/85 sm:text-xl"
          >
            {SITE_CONFIG.heroLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-[#111111] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F2ED] transition-colors duration-200 hover:bg-[#2F4BFF]"
            >
              View My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href={SITE_CONFIG.resumePageUrl}
              className="inline-flex items-center gap-2 border-b border-[#111111] pb-1 font-mono text-xs uppercase tracking-[0.16em] text-[#111111] transition-colors duration-200 hover:border-[#2F4BFF] hover:text-[#2F4BFF]"
            >
              Download Resume
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Right: Live Dot-Field Canvas (or optional portrait if configured later) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4"
        >
          {hasPortrait ? (
            <div className="overflow-hidden border border-[rgba(17,17,17,0.14)] bg-[#ECE9E2]">
              <img
                src={SITE_CONFIG.portrait}
                alt={`Portrait of ${SITE_CONFIG.name}`}
                className="aspect-[4/4] w-full object-cover"
              />
            </div>
          ) : (
            <DotFieldCanvas />
          )}
        </motion.div>
      </div>

      {/* Bottom hairline editorial metadata bar */}
      <EditorialRule className="mt-14 lg:mt-20" />

      <div className="grid grid-cols-1 gap-4 pt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#66645F] sm:grid-cols-3">
        <div>
          <span>B.Tech AI &amp; Data Science · Class of </span>
          <CountUpStat value={SITE_CONFIG.graduationYear} className="text-[#111111]" />
        </div>
        <div className="sm:text-center">
          <span>CGPA </span>
          <CountUpStat value={SITE_CONFIG.cgpa} decimals={2} className="text-[#111111]" />
          <span> / {SITE_CONFIG.cgpaScale}</span>
        </div>
        <div className="sm:text-right">{SITE_CONFIG.location}</div>
      </div>
    </section>
  );
}
