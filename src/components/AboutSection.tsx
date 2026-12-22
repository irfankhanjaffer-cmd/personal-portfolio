"use client";

import { motion } from "framer-motion";
import { ABOUT_CONTENT, SITE_CONFIG } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";
import { CountUpStat } from "./CountUpStat";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      <EditorialRule className="mb-14" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
            02 / About
          </p>

          <div className="mt-8 border-t border-[rgba(17,17,17,0.14)] pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#66645F]">
              Cumulative GPA
            </p>
            <p className="mt-1 font-serif text-6xl font-normal leading-none text-[#111111] sm:text-7xl">
              <CountUpStat value={SITE_CONFIG.cgpa} decimals={2} />
            </p>
            <p className="mt-2 font-mono text-[11px] text-[#66645F]">
              Out of {SITE_CONFIG.cgpaScale} · B.Tech AI &amp; DS (2027)
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <LineReveal
            lines={[ABOUT_CONTENT.heading]}
            className="font-serif text-[clamp(2.2rem,4.6vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#111111]"
          />

          <div className="mt-8 space-y-5 text-base leading-[1.78] text-[#111111]/85 sm:text-lg">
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

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[rgba(17,17,17,0.14)] pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#66645F]">
                Education
              </h3>
              <ul className="mt-4 space-y-5">
                {ABOUT_CONTENT.education.map((edu) => (
                  <li key={edu.degree}>
                    <p className="text-sm font-semibold text-[#111111]">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-sm text-[#66645F]">
                      {edu.institution}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#66645F]">
                      {edu.period} · {edu.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#66645F]">
                Languages
              </h3>
              <ul className="mt-4 space-y-3">
                {ABOUT_CONTENT.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-baseline justify-between border-b border-[rgba(17,17,17,0.1)] pb-2 text-sm"
                  >
                    <span className="text-[#111111]">{lang.name}</span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#66645F]">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
