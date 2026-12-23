"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { Neural4DCanvas } from "./Neural4DCanvas";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";
import { CountUpStat } from "./CountUpStat";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="mx-auto max-w-6xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12 lg:pt-16 [@media(max-height:520px)]:pt-4"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left: Crisp recruiter-first headline */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[rgba(59,91,219,0.2)] bg-white px-3 py-1.5 shadow-sm sm:mb-5 sm:px-3.5"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#3B5BDB]" aria-hidden="true" />
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-[#3B5BDB] sm:text-[11px] sm:tracking-[0.12em]">
              AI/ML &amp; Data Science Internships
            </span>
          </motion.div>

          <LineReveal
            as="h1"
            immediate
            lines={["Irfan Khan J"]}
            className="text-aurora break-words font-display text-[clamp(2.75rem,12vw,6.1rem)] font-bold leading-[0.94] tracking-[-0.035em]"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-3.5 max-w-lg text-[15px] leading-[1.6] text-[#475569] sm:mt-4 sm:text-xl"
          >
            {SITE_CONFIG.heroLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-row sm:items-center sm:gap-3"
          >
            <a
              href="#work"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#3B5BDB] sm:px-6 sm:text-xs sm:tracking-[0.12em]"
            >
              Projects
              <ArrowDownRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            </a>

            <Link
              href={SITE_CONFIG.resumePageUrl}
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[rgba(15,23,42,0.14)] bg-white px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#0F172A] transition-colors hover:border-[#3B5BDB] hover:text-[#3B5BDB] sm:px-6 sm:text-xs sm:tracking-[0.12em]"
            >
              Resume
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Compact 3-stat strip proportioned for 320px–430px phones */}
          <dl className="mt-6 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-4">
            {[
              { label: "CGPA", value: <CountUpStat value={SITE_CONFIG.cgpa} decimals={2} />, color: "#3B5BDB" },
              { label: "Class", value: <CountUpStat value={SITE_CONFIG.graduationYear} />, color: "#0F766E" },
              { label: "Venture", value: "Vmakitec", color: "#0F172A" },
            ].map((stat) => (
              <div key={stat.label} className="glass-panel min-w-0 rounded-2xl p-2.5 text-center sm:p-4 sm:text-left">
                <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#475569] sm:text-[10px] sm:tracking-[0.14em]">
                  {stat.label}
                </dt>
                <dd
                  className="mt-0.5 truncate font-display text-[15px] font-bold sm:mt-1 sm:text-2xl"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: Light interactive 4D Cube / AI Net / IK Core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="min-w-0 lg:col-span-5"
        >
          <Neural4DCanvas />
        </motion.div>
      </div>

      <EditorialRule className="mt-12 sm:mt-16" />
    </section>
  );
}
