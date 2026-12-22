"use client";

import { motion } from "framer-motion";
import { GraduationCap, Globe } from "lucide-react";
import { ABOUT_CONTENT } from "@/content/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[rgba(244,241,234,0.08)] px-6 py-24 sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6EE7F9]">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F1EA]">
            {ABOUT_CONTENT.heading}
          </h2>

          <div className="mt-8 space-y-5 text-base leading-[1.78] text-[#A3A1AD] sm:text-lg">
            {ABOUT_CONTENT.paragraphs.map((text, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {text}
              </motion.p>
            ))}
          </div>
        </motion.div>

        {/* Right education & languages column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 lg:col-span-5"
        >
          <div className="rounded-2xl border border-[rgba(244,241,234,0.1)] bg-[#111119] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#FF5C39]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                Education
              </span>
            </div>

            <div className="mt-6 space-y-6">
              {ABOUT_CONTENT.education.map((edu, i) => (
                <div
                  key={edu.degree}
                  className={
                    i > 0
                      ? "border-t border-[rgba(244,241,234,0.08)] pt-5"
                      : ""
                  }
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-medium text-[#F4F1EA]">
                      {edu.degree}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm text-[#A3A1AD]">
                    {edu.institution}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="text-[#A3A1AD]">{edu.period}</span>
                    <span className="rounded-full bg-[rgba(110,231,249,0.1)] px-2.5 py-0.5 text-[#6EE7F9]">
                      {edu.detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[rgba(244,241,234,0.1)] bg-[#111119] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#7C5CFF]">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                Languages
              </span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {ABOUT_CONTENT.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="inline-flex items-baseline gap-2 rounded-full border border-[rgba(244,241,234,0.12)] px-3.5 py-1.5 text-sm text-[#F4F1EA]"
                >
                  <span>{lang.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A1AD]">
                    {lang.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
