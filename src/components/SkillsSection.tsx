"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { Tilt3DCard } from "./Tilt3DCard";

export function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState<{
    name: string;
    projects: string[];
  } | null>(null);

  const highlightedIds = new Set(activeSkill?.projects ?? []);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B5BDB]">
            Skills
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A]">
            Core Stack
          </h2>
        </div>
        <p className="text-sm text-[#475569]">Tap a skill to highlight projects.</p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => (
          <Tilt3DCard
            key={category.id}
            glowColor="rgba(59,91,219,0.08)"
            maxTilt={3}
            className="glass-panel rounded-2xl p-5"
          >
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#475569]">
              {category.label}
            </h3>
            <ul className="mt-3.5 flex flex-wrap gap-2">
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
                      className={`inline-flex min-h-[42px] items-center rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                        isSelected
                          ? "border-[#3B5BDB] bg-[#3B5BDB] text-white"
                          : "border-[rgba(15,23,42,0.1)] bg-[#F7F8FA] text-[#0F172A] hover:border-[#3B5BDB]"
                      }`}
                    >
                      {skill.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Tilt3DCard>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PROJECTS.map((project) => {
          const highlighted = highlightedIds.has(project.id);
          return (
            <a
              key={project.id}
              href={`#project-${project.id}`}
              className={`flex min-h-[58px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors ${
                highlighted
                  ? "border-[#3B5BDB] bg-[#E0E7FF]/60 font-semibold text-[#1E3A8A]"
                  : "border-[rgba(15,23,42,0.08)] bg-white text-[#0F172A] hover:border-[#3B5BDB]"
              }`}
            >
              <span className="truncate">
                {highlighted ? `${activeSkill?.name} → ` : ""}
                {project.shortTitle}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          );
        })}
      </div>

      <EditorialRule className="mt-14" />
    </section>
  );
}
