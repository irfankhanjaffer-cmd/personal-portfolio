"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";

export function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState<{
    name: string;
    projects: string[];
  } | null>(null);

  const highlightedIds = new Set(activeSkill?.projects ?? []);

  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      <EditorialRule className="mb-14" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
            03 / Skills Index
          </p>
          <LineReveal
            lines={["Capabilities grouped", "as listed in my resume."]}
            className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.2rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#111111]"
          />
        </div>
        <div className="lg:col-span-5 lg:text-right">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#66645F]">
            Hover or tap any skill to highlight related projects
          </p>
        </div>
      </div>

      {/* Editorial Skills Index */}
      <div className="mt-14 divide-y divide-[rgba(17,17,17,0.14)] border-y border-[rgba(17,17,17,0.14)]">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:items-baseline"
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#66645F] lg:col-span-4">
              {category.label}
            </h3>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:col-span-8">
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
                      className={`inline-flex min-h-[44px] items-center font-serif text-2xl transition-colors duration-200 sm:text-3xl ${
                        isSelected
                          ? "text-[#2F4BFF] underline decoration-[#2F4BFF] underline-offset-4"
                          : "text-[#111111] hover:text-[#2F4BFF]"
                      }`}
                    >
                      {skill.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Linked project highlight strip */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PROJECTS.map((project) => {
          const highlighted = highlightedIds.has(project.id);
          return (
            <a
              key={project.id}
              href={`#project-${project.id}`}
              className={`flex items-center justify-between border px-5 py-4 transition-all duration-200 ${
                highlighted
                  ? "border-[#2F4BFF] bg-[#2F4BFF] text-[#F4F2ED]"
                  : "border-[rgba(17,17,17,0.14)] bg-transparent text-[#111111] hover:border-[#111111]"
              }`}
            >
              <div>
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                    highlighted ? "text-[#F4F2ED]/80" : "text-[#66645F]"
                  }`}
                >
                  {highlighted
                    ? `Used in · ${activeSkill?.name}`
                    : `Project ${project.index} · ${project.status}`}
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl">
                  {project.shortTitle}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
