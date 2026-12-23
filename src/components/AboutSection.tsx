"use client";

import { motion } from "framer-motion";
import { ABOUT_CONTENT } from "@/content/site";
import { SpotlightCard } from "./SpotlightCard";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8E8E93]">
          About
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
          {ABOUT_CONTENT.heading}
        </h2>
      </div>

      {/* Bento layout for About / Education / Languages */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <SpotlightCard className="h-full rounded-3xl p-6 sm:p-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
              Background
            </h3>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.72] text-[#C7C7CC]">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <SpotlightCard className="rounded-3xl p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
              Education
            </h3>
            <ul className="mt-4 space-y-4">
              {ABOUT_CONTENT.education.map((edu) => (
                <li key={edu.degree}>
                  <p className="text-sm font-medium text-[#F5F5F7]">
                    {edu.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-[#8E8E93]">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#8E8E93]">
                    {edu.period} · <span className="text-[#F5F5F7]">{edu.detail}</span>
                  </p>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          <SpotlightCard className="rounded-3xl p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
              Languages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {ABOUT_CONTENT.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-center justify-between border-b border-white/[0.06] pb-2 text-sm last:border-0 last:pb-0"
                >
                  <span className="text-[#F5F5F7]">{lang.name}</span>
                  <span className="font-mono text-xs text-[#8E8E93]">
                    {lang.level}
                  </span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
