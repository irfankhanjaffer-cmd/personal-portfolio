"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";
import { Tilt3DCard } from "./Tilt3DCard";

const CATEGORY_COLORS: Record<string, string> = {
  programming: "#00E5FF",
  data: "#FF4D7D",
  "ai-app": "#9B5CFF",
  tools: "#10F0A4",
};

export function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState<{
    name: string;
    projects: string[];
  } | null>(null);

  const highlightedIds = new Set(activeSkill?.projects ?? []);

  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D7D]">
            03 / Skills Matrix
          </p>
          <LineReveal
            lines={["Color-coded stack", "from my updated resume."]}
            className="mt-3 font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#F5F6FF]"
          />
        </div>
        <div className="lg:col-span-5 lg:text-right">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A2A7C8]">
            Tap or hover any skill to light up related projects
          </p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => {
          const color = CATEGORY_COLORS[category.id] ?? "#00E5FF";
          return (
            <Tilt3DCard
              key={category.id}
              glowColor={`${color}2b`}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
                <h3
                  className="font-mono text-xs font-semibold uppercase tracking-[0.16em]"
                  style={{ color }}
                >
                  {category.label}
                </h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2.5">
                {category.skills.map((skill) => {
                  const isSelected = activeSkill?.name === skill.name;
                  return (
                    <li key={skill.name}>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onMouseEnter={() => setActiveSkill(skill)}
                        onFocus={() => setActiveSkill(skill)}
                        onClick={() =>
                          setActiveSkill(isSelected ? null : skill)
                        }
                        className={`inline-flex min-h-[44px] items-center rounded-xl border px-4 py-2 font-mono text-xs transition-all duration-200 ${
                          isSelected
                            ? "border-transparent font-semibold text-[#060711]"
                            : "border-[rgba(162,167,200,0.2)] bg-[#060711]/70 text-[#F5F6FF] hover:border-[rgba(245,246,255,0.45)]"
                        }`}
                        style={
                          isSelected
                            ? {
                                backgroundColor: color,
                                boxShadow: `0 0 22px ${color}66`,
                              }
                            : undefined
                        }
                      >
                        {skill.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Tilt3DCard>
          );
        })}
      </div>

      {/* Linked project highlight strip */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PROJECTS.map((project, i) => {
          const highlighted = highlightedIds.has(project.id);
          const color = i === 0 ? "#00E5FF" : "#9B5CFF";
          return (
            <a
              key={project.id}
              href={`#project-${project.id}`}
              className="flex min-h-[72px] items-center justify-between gap-4 rounded-2xl border px-5 py-4 transition-all duration-200"
              style={
                highlighted
                  ? {
                      borderColor: color,
                      background: `linear-gradient(120deg, ${color}28, rgba(14,16,34,0.92))`,
                      boxShadow: `0 0 28px ${color}33`,
                    }
                  : {
                      borderColor: "rgba(162,167,200,0.16)",
                      backgroundColor: "rgba(14,16,34,0.6)",
                    }
              }
            >
              <div className="min-w-0">
                <p
                  className="font-mono text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: highlighted ? color : "#A2A7C8" }}
                >
                  {highlighted
                    ? `Applied in · ${activeSkill?.name}`
                    : `Project ${project.index} · ${project.status}`}
                </p>
                <p className="mt-1 truncate font-display text-lg font-semibold text-[#F5F6FF]">
                  {project.shortTitle}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F5F6FF]" aria-hidden="true" />
            </a>
          );
        })}
      </div>

      <EditorialRule className="mt-20" />
    </section>
  );
}
