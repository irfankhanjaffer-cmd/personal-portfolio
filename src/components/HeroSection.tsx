"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { MagneticButton } from "./MagneticButton";

const HeroParticlePortrait = dynamic(
  () => import("./HeroParticlePortrait").then((m) => m.HeroParticlePortrait),
  {
    ssr: false,
    loading: () => (
      <div className="flex aspect-[4/5] w-full max-w-[480px] items-center justify-center sm:aspect-square lg:max-w-[540px]">
        <div className="h-44 w-44 animate-pulse rounded-full bg-[radial-gradient(circle,rgba(110,231,249,0.16),rgba(124,92,255,0.06),transparent_70%)]" />
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-x-clip px-6 pb-16 pt-28 sm:px-10 md:pt-32 lg:px-14"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="signal-grain pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,92,255,0.08),transparent_68%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Left editorial typography */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[rgba(244,241,234,0.14)] bg-[#111119]/80 px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#6EE7F9]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A1AD]">
              {SITE_CONFIG.roleTitle}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3.1rem,8vw,6.2rem)] font-semibold leading-[0.94] tracking-[-0.035em] text-[#F4F1EA]"
          >
            {SITE_CONFIG.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[#A3A1AD] sm:text-xl"
          >
            {SITE_CONFIG.heroLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-mono text-xs tracking-wide text-[#A3A1AD]/80"
          >
            B.Tech AI &amp; DS · Class of {SITE_CONFIG.graduationYear} · Seeking AI/ML &amp; Data Science Internships
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              href="#projects"
              className="rounded-full bg-[#FF5C39] px-6 py-3 text-sm font-semibold text-[#07070A] shadow-[0_0_0_1px_rgba(255,92,57,0.4)] hover:bg-[#ff7152]"
            >
              View My Work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={SITE_CONFIG.resumePageUrl}
              className="rounded-full border border-[rgba(244,241,234,0.2)] bg-[#111119]/70 px-6 py-3 text-sm font-medium text-[#F4F1EA] hover:border-[#F4F1EA]/50 hover:bg-[#171722]"
            >
              <FileText className="h-4 w-4 text-[#6EE7F9]" aria-hidden="true" />
              Download Resume
            </MagneticButton>
          </motion.div>

          {/* Compact proof line for 30-second recruiter scan */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-12 grid w-full max-w-lg grid-cols-3 gap-6 border-t border-[rgba(244,241,234,0.1)] pt-6"
          >
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A1AD]">
                CGPA
              </dt>
              <dd className="mt-1 font-display text-lg font-medium text-[#F4F1EA]">
                8.28 / 10
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A1AD]">
                Focus
              </dt>
              <dd className="mt-1 font-display text-lg font-medium text-[#F4F1EA]">
                AI / Data
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A1AD]">
                Location
              </dt>
              <dd className="mt-1 font-display text-lg font-medium text-[#F4F1EA]">
                Chennai
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Right WebGL particle portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <HeroParticlePortrait />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A3A1AD] transition-colors hover:text-[#F4F1EA] md:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
