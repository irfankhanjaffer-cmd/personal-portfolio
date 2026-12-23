"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { Neural4DCanvas } from "./Neural4DCanvas";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";
import { CountUpStat } from "./CountUpStat";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:px-12 lg:pt-16 [@media(max-height:520px)]:pt-4"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left: Bold colorful AI typography */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[rgba(0,229,255,0.28)] bg-[#0E1022]/85 px-3.5 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#00E5FF]" aria-hidden="true" />
            <span className="truncate font-mono text-[11px] uppercase tracking-[0.12em] text-[#D8DCFF] sm:tracking-[0.15em]">
              {SITE_CONFIG.roleTitle}
            </span>
          </motion.div>

          <LineReveal
            as="h1"
            immediate
            lines={["Irfan Khan J"]}
            className="text-aurora break-words font-display text-[clamp(2.9rem,11vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.035em]"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-[1.65] text-[#C8CCE8] sm:mt-6 sm:text-xl sm:leading-[1.58]"
          >
            {SITE_CONFIG.heroLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a
              href="#work"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] via-[#9B5CFF] to-[#FF4D7D] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#060711] shadow-[0_10px_32px_rgba(0,229,255,0.22)] transition-transform duration-200 hover:scale-[1.03]"
            >
              View My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href={SITE_CONFIG.resumePageUrl}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[rgba(162,167,200,0.3)] bg-[#0E1022]/80 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-[#F5F6FF] backdrop-blur-md transition-colors duration-200 hover:border-[#00E5FF] hover:text-[#00E5FF]"
            >
              Download Resume
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Compact proof strip */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-9 grid grid-cols-3 gap-3 sm:mt-11 sm:gap-4"
          >
            {[
              { label: "CGPA", value: <CountUpStat value={SITE_CONFIG.cgpa} decimals={2} />, sub: "/ 10", color: "#00E5FF" },
              { label: "Class Of", value: <CountUpStat value={SITE_CONFIG.graduationYear} />, sub: "B.Tech AI", color: "#9B5CFF" },
              { label: "Base", value: "Chennai", sub: "Co-Founder", color: "#10F0A4" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-panel rounded-2xl p-3.5 sm:p-4"
              >
                <dt
                  className="font-mono text-[10px] uppercase tracking-[0.14em]"
                  style={{ color: stat.color }}
                >
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-[#F5F6FF] sm:text-2xl">
                  {stat.value}
                </dd>
                <p className="font-mono text-[10px] text-[#A2A7C8]">
                  {stat.sub}
                </p>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right: Interactive 4D Tesseract / AI Neural Network / IK Signal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-5"
        >
          <Neural4DCanvas />
        </motion.div>
      </div>

      <EditorialRule className="mt-12 sm:mt-16" />
    </section>
  );
}
