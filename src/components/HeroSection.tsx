"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { SpotlightCard } from "./SpotlightCard";
import { CountUpStat } from "./CountUpStat";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 md:pt-24 [@media(max-height:520px)]:pt-8"
    >
      {/* Top quiet availability badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 flex justify-start sm:justify-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#141417] px-3.5 py-1.5 text-xs text-[#8E8E93]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#2F6BFF]"
            aria-hidden="true"
          />
          Open to AI/ML &amp; Data Science Internships
        </span>
      </motion.div>

      {/* Main Apple / Linear Display Headline */}
      <div className="mx-auto max-w-3xl text-left sm:text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="break-words text-[clamp(2.8rem,8.5vw,5.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#F5F5F7]"
        >
          {SITE_CONFIG.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-xl text-base leading-[1.6] text-[#8E8E93] sm:text-xl"
        >
          {SITE_CONFIG.heroLine}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-3.5"
        >
          <a
            href="#work"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F5F5F7] px-6 py-3 text-sm font-medium text-[#0B0B0D] transition-colors duration-150 hover:bg-white"
          >
            View My Work
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <Link
            href={SITE_CONFIG.resumePageUrl}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-[#141417] px-6 py-3 text-sm font-medium text-[#F5F5F7] transition-colors duration-150 hover:border-white/30 hover:bg-[#1A1A1F]"
          >
            Download Resume
            <ArrowUpRight className="h-4 w-4 text-[#8E8E93]" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>

      {/* Crisp 4-tile Apple/Linear Bento Proof Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 lg:grid-cols-4 lg:gap-4"
      >
        <SpotlightCard className="rounded-2xl p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8E93]">
            CGPA
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7]">
            <CountUpStat value={SITE_CONFIG.cgpa} decimals={2} />
          </p>
          <p className="mt-1 text-xs text-[#8E8E93]">out of 10</p>
        </SpotlightCard>

        <SpotlightCard className="rounded-2xl p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8E93]">
            Graduation
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7]">
            <CountUpStat value={SITE_CONFIG.graduationYear} />
          </p>
          <p className="mt-1 text-xs text-[#8E8E93]">B.Tech AI &amp; DS</p>
        </SpotlightCard>

        <SpotlightCard className="rounded-2xl p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8E93]">
            Venture
          </p>
          <p className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F7] sm:text-2xl">
            Vmakitec
          </p>
          <p className="mt-1 text-xs text-[#8E8E93]">Co-Founder · MSME</p>
        </SpotlightCard>

        <SpotlightCard className="rounded-2xl p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8E93]">
            Core Stack
          </p>
          <p className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F7] sm:text-2xl">
            Python · SQL
          </p>
          <p className="mt-1 text-xs text-[#8E8E93]">PostgreSQL · Power BI</p>
        </SpotlightCard>
      </motion.div>
    </section>
  );
}
