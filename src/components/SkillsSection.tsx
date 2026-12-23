"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES } from "@/content/site";
import { SpotlightCard } from "./SpotlightCard";

export function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState<{
    name: string;
    projects: string[];
  } | null>(null);

  const highlightedIds = new Set(activeSkill?.projects ?? []);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8E8E93]">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
            Technical Skills
          </h2>
        </div>
        <p className="text-sm text-[#8E8E93]">
          Tap or hover a skill to highlight related projects.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => (
          <SpotlightCard key={category.id} className="rounded-3xl p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
              {category.label}
            </h3>

            <ul className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => {
                const isSelected = activeSkill?.name === skill.name;
                return (
                  <li key={skill.name}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onMouseEnter={() => setActiveSkill(skill)}
                      onFocus={() => setActiveSkill(skill)}
                      onClick={() => setActiveSkill(isSelected ? null : skill)}
                      className={`inline-flex min-h-[44px] items-center rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                        isSelected
                          ? "border-[#2F6BFF] bg-[#2F6BFF] text-white"
                          : "border-white/[0.08] bg-[#0B0B0D]/70 text-[#F5F5F7] hover:border-white/25"
                      }`}
                    >
                      {skill.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </SpotlightCard>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PROJECTS.map((project) => {
          const highlighted = highlightedIds.has(project.id);
          return (
            <a
              key={project.id}
              href={`#project-${project.id}`}
              className={`flex min-h-[68px] items-center justify-between gap-4 rounded-2xl border px-5 py-4 transition-colors duration-150 ${
                highlighted
                  ? "border-[#2F6BFF] bg-[#2F6BFF]/10 text-[#F5F5F7]"
                  : "border-white/[0.08] bg-[#141417] text-[#F5F5F7] hover:border-white/20"
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                    highlighted ? "text-[#7CA2FF]" : "text-[#8E8E93]"
                  }`}
                >
                  {highlighted
                    ? `Used in · ${activeSkill?.name}`
                    : `${project.status}`}
                </p>
                <p className="mt-0.5 truncate text-base font-medium">
                  {project.shortTitle}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E93]" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
