"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/content/site";

const SkillDataCore = dynamic(
  () => import("./SkillDataCore").then((m) => m.SkillDataCore),
  {
    ssr: false,
    loading: () => (
      <div className="flex aspect-square w-full max-w-[380px] items-center justify-center">
        <div className="h-44 w-44 animate-pulse rounded-full border border-[rgba(244,241,234,0.12)]" />
      </div>
    ),
  }
);

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<SkillCategory["id"]>("programming");
  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === selectedId) ?? SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      className="relative border-t border-[rgba(244,241,234,0.08)] px-6 py-24 sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6EE7F9]">
            02 / Skills
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F1EA]">
            Technical stack &amp; analytical core.
          </h2>
          <p className="mt-4 text-base text-[#A3A1AD]">
            Select a category to shift the data core and inspect the skills listed in my resume, linked to where they are applied.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* 3D Data Core */}
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <SkillDataCore accentColor={activeCategory.color} />
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3A1AD]">
              Active node:{" "}
              <span style={{ color: activeCategory.color }}>
                {activeCategory.shortLabel}
              </span>
            </p>
          </div>

          {/* Interactive real HTML category selector & skills */}
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Skill categories"
              className="flex flex-wrap gap-2"
            >
              {SKILL_CATEGORIES.map((category) => {
                const isSelected = category.id === selectedId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`panel-${category.id}`}
                    onClick={() => setSelectedId(category.id)}
                    className={`rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-200 ${
                      isSelected
                        ? "border-transparent text-[#07070A] font-semibold"
                        : "border-[rgba(244,241,234,0.14)] bg-[#111119] text-[#A3A1AD] hover:border-[rgba(244,241,234,0.3)] hover:text-[#F4F1EA]"
                    }`}
                    style={
                      isSelected ? { backgroundColor: category.color } : undefined
                    }
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 min-h-[260px] rounded-2xl border border-[rgba(244,241,234,0.1)] bg-[#111119] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  id={`panel-${activeCategory.id}`}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: activeCategory.color }}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-2xl font-semibold text-[#F4F1EA]">
                      {activeCategory.label}
                    </h3>
                  </div>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A3A1AD] sm:text-base">
                    {activeCategory.summary}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {activeCategory.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-[rgba(244,241,234,0.12)] bg-[#07070A]/60 px-3.5 py-2 font-mono text-sm text-[#F4F1EA]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-[rgba(244,241,234,0.08)] pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A3A1AD]">
                      Applied in
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-3">
                      {activeCategory.relatedProjects.map((proj) => (
                        <a
                          key={proj.id}
                          href={`#project-${proj.id}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F1EA] underline-offset-4 transition-colors hover:text-[#6EE7F9] hover:underline"
                        >
                          <span>{proj.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
