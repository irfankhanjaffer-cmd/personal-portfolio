"use client";

import { motion } from "framer-motion";
import { GraduationCap, Globe } from "lucide-react";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";
import { CountUpStat } from "./CountUpStat";
import { Tilt3DCard } from "./Tilt3DCard";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9B5CFF]">
            02 / About
          </p>
          <LineReveal
            lines={[ABOUT_CONTENT.heading]}
            className="mt-3 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F5F6FF]"
          />

          <div className="mt-7 space-y-4 text-base leading-[1.78] text-[#C8CCE8]">
            {ABOUT_CONTENT.paragraphs.map((p, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <Tilt3DCard
            glowColor="rgba(0, 229, 255, 0.2)"
            className="glass-panel rounded-3xl p-6"
          >
            <div className="flex items-center gap-2.5 text-[#00E5FF]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                Education
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-aurora font-display text-5xl font-bold">
                <CountUpStat value={SITE_CONFIG.cgpa} decimals={2} />
              </span>
              <span className="font-mono text-xs text-[#A2A7C8]">/ 10 CGPA</span>
            </div>

            <ul className="mt-5 space-y-4 border-t border-[rgba(162,167,200,0.14)] pt-4">
              {ABOUT_CONTENT.education.map((edu) => (
                <li key={edu.degree}>
                  <p className="text-sm font-semibold text-[#F5F6FF]">
                    {edu.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-[#A2A7C8]">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#00E5FF]">
                    {edu.period}
                  </p>
                </li>
              ))}
            </ul>
          </Tilt3DCard>

          <Tilt3DCard
            glowColor="rgba(16, 240, 164, 0.16)"
            className="glass-panel rounded-3xl p-6"
          >
            <div className="flex items-center gap-2.5 text-[#10F0A4]">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                Languages
              </span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {ABOUT_CONTENT.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="inline-flex items-baseline gap-2 rounded-full border border-[rgba(162,167,200,0.2)] bg-[#060711]/60 px-3.5 py-2 text-sm text-[#F5F6FF]"
                >
                  <span>{lang.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#10F0A4]">
                    {lang.level}
                  </span>
                </li>
              ))}
            </ul>
          </Tilt3DCard>
        </div>
      </div>

      <EditorialRule className="mt-20" />
    </section>
  );
}
