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
      className="mx-auto max-w-7xl px-5 pb-12 pt-7 sm:px-8 sm:pt-12 lg:px-12 lg:pt-16 [@media(max-height:520px)]:pt-4"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        {/* Left: Editorial Name & Value Proposition */}
        <div className="min-w-0 lg:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-4 break-words font-mono text-[11px] uppercase tracking-[0.16em] text-[#66645F] sm:mb-6 sm:tracking-[0.18em]"
          >
            {SITE_CONFIG.roleTitle}
          </motion.p>

          <LineReveal
            as="h1"
            immediate
            lines={["Irfan Khan J"]}
            className="break-words font-serif text-[clamp(2.9rem,13vw,9.4rem)] font-normal leading-[0.9] tracking-[-0.03em] text-[#111111]"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-[1.6] text-[#111111]/85 sm:mt-7 sm:text-xl sm:leading-[1.55]"
          >
            {SITE_CONFIG.heroLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
          >
            <a
              href="#work"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#111111] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F2ED] transition-colors duration-200 hover:bg-[#2F4BFF] sm:justify-start"
            >
              View My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href={SITE_CONFIG.resumePageUrl}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border-b border-[#111111] pb-1 font-mono text-xs uppercase tracking-[0.16em] text-[#111111] transition-colors duration-200 hover:border-[#2F4BFF] hover:text-[#2F4BFF] sm:justify-start"
            >
              Download Resume
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Right: Live Dot-Field Canvas (or optional portrait if configured later) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-4"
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
      <EditorialRule className="mt-10 sm:mt-14 lg:mt-20" />

      <div className="grid grid-cols-1 gap-2.5 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#66645F] sm:grid-cols-3 sm:gap-4 sm:tracking-[0.15em]">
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
