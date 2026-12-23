"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { PROJECTS, type Project } from "@/content/site";
import { SpotlightCard } from "./SpotlightCard";
import {
  EcommercePipelineIllustration,
  MindTwinIllustration,
} from "./ProjectIllustrations";

function MobileVerticalFlow({ project }: { project: Project }) {
  return (
    <div className="bg-[#0F0F12] p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8E93]">
        {project.id === "ecommerce-pipeline"
          ? "Pipeline Overview · Mobile"
          : "Planned Architecture · In Progress"}
      </p>
      <div className="mt-4 flex flex-col">
        {project.architectureStages.map((stage, idx) => (
          <div key={stage.id} className="flex flex-col items-stretch">
            <div className="rounded-xl border border-white/[0.08] bg-[#141417] px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#2F6BFF]">
                  0{idx + 1}
                </span>
                <span className="font-mono text-[10px] uppercase text-[#8E8E93]">
                  {project.status === "In progress" && idx >= 2
                    ? "Planned"
                    : "Stage"}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#F5F5F7]">
                {stage.label}
              </p>
              <p className="mt-0.5 text-xs text-[#8E8E93]">{stage.detail}</p>
            </div>
            {idx < project.architectureStages.length - 1 && (
              <div className="flex justify-center py-1.5" aria-hidden="true">
                <ArrowDown className="h-3.5 w-3.5 text-[#8E8E93]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  const openCaseStudy = (project: Project) => {
    setSelected(project);
    try {
      window.history.pushState({ caseStudy: project.id }, "", `#case-${project.id}`);
    } catch {
      // ignore
    }
  };

  const closeCaseStudy = () => {
    setSelected(null);
    if (window.location.hash.startsWith("#case-")) {
      try {
        window.history.back();
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    const onPopState = () => {
      if (!window.location.hash.startsWith("#case-")) setSelected(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selected) closeCaseStudy();
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8E8E93]">
            Selected Work
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
            Projects
          </h2>
        </div>
        <p className="text-sm text-[#8E8E93]">
          Click any project to open the full case study.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {PROJECTS.map((project) => (
          <motion.article
            key={project.id}
            id={`project-${project.id}`}
            layoutId={`bento-proj-${project.id}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex"
          >
            <SpotlightCard className="flex w-full flex-col justify-between rounded-3xl p-5 sm:p-6">
              <div>
                <button
                  type="button"
                  onClick={() => openCaseStudy(project)}
                  className="block w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F0F12] text-left transition-colors hover:border-white/20"
                >
                  <div className="sm:hidden">
                    <MobileVerticalFlow project={project} />
                  </div>
                  <div className="hidden aspect-[16/10] w-full sm:block">
                    {project.id === "ecommerce-pipeline" ? (
                      <EcommercePipelineIllustration />
                    ) : (
                      <MindTwinIllustration />
                    )}
                  </div>
                </button>
                <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#8E8E93]">
                  <span>{project.image ? "Screenshot" : "Illustration"}</span>
                  <span>{project.year}</span>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      project.status === "In progress"
                        ? "bg-[#2F6BFF]/15 text-[#7CA2FF]"
                        : "bg-white/[0.08] text-[#F5F5F7]"
                    }`}
                  >
                    {project.status}
                  </span>
                  <span className="text-xs text-[#8E8E93]">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7]">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(project)}
                    className="text-left transition-colors hover:text-[#2F6BFF]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm leading-[1.65] text-[#8E8E93]">
                  {project.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-[#C7C7CC]"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={() => openCaseStudy(project)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:text-[#2F6BFF]"
                >
                  Open case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-[#8E8E93] transition-colors hover:text-[#F5F5F7]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </SpotlightCard>
          </motion.article>
        ))}
      </div>

      {/* Linear-style Case Study Modal with Back button support */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="linear-case-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={closeCaseStudy}
          >
            <motion.div
              layoutId={`bento-proj-${selected.id}`}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/[0.12] bg-[#141417] p-6 pb-[calc(1.75rem+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
                    {selected.category} · {selected.status}
                  </p>
                  <h3
                    id="linear-case-title"
                    className="mt-2 break-words text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7] sm:text-3xl"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeCaseStudy}
                  aria-label="Close case study"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.12] text-[#F5F5F7] transition-colors hover:bg-white/[0.08]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {selected.plannedNote && (
                <div className="mt-5 rounded-xl border border-[#2F6BFF]/30 bg-[#2F6BFF]/10 px-4 py-3 text-sm leading-relaxed text-[#C7D7FF]">
                  <strong>In progress: </strong>
                  {selected.plannedNote}
                </div>
              )}

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08]">
                <div className="sm:hidden">
                  <MobileVerticalFlow project={selected} />
                </div>
                <div className="hidden aspect-[16/9] w-full sm:block">
                  {selected.id === "ecommerce-pipeline" ? (
                    <EcommercePipelineIllustration />
                  ) : (
                    <MindTwinIllustration />
                  )}
                </div>
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8E93]">
                Original illustration — not a screenshot
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.06] bg-[#0B0B0D]/60 p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-[1.65] text-[#C7C7CC]">
                    {selected.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.06] bg-[#0B0B0D]/60 p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
                    Approach
                  </h4>
                  <p className="mt-2 text-sm leading-[1.65] text-[#C7C7CC]">
                    {selected.approach}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
                    My Role
                  </h4>
                  <p className="mt-2 text-sm leading-[1.65] text-[#C7C7CC]">
                    {selected.role}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
                    Tools
                  </h4>
                  <p className="mt-2 break-words font-mono text-xs leading-loose text-[#F5F5F7]">
                    {selected.tools.join(" · ")}
                  </p>
                </div>
              </div>

              {selected.repoUrl && (
                <div className="mt-7 border-t border-white/[0.08] pt-5">
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F7] px-6 py-3 text-sm font-medium text-[#0B0B0D] transition-colors hover:bg-white sm:w-auto"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    View on GitHub
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
