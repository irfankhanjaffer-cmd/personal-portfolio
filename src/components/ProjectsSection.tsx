"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { PROJECTS, type Project } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { Tilt3DCard } from "./Tilt3DCard";
import {
  EcommercePipelineIllustration,
  MindTwinIllustration,
} from "./ProjectIllustrations";

function MobileVerticalFlow({ project }: { project: Project }) {
  const isMindTwin = project.id === "mindtwin";
  return (
    <div className="relative overflow-hidden bg-[#F1F5F9] p-3.5">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#475569]">
          {isMindTwin ? "AI Digital Twin · Live Flow" : "Pipeline · Live Flow"}
        </p>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-[#3B5BDB]">
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-[#3B5BDB]"
          />
          Active
        </span>
      </div>

      <div className="mt-2.5 flex flex-col">
        {project.architectureStages.map((stage, idx) => {
          const accent = idx % 2 === 0 ? "#3B5BDB" : "#0F766E";
          return (
            <div key={stage.id} className="flex flex-col items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="relative overflow-hidden rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2"
              >
                {/* Animated subtle shimmer progress bar at bottom of each stage */}
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{
                    duration: 2.2,
                    delay: idx * 0.45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] w-1/2 opacity-80"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                  }}
                />
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold"
                    style={{ color: accent }}
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.35, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{
                        duration: 1.8,
                        delay: idx * 0.35,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-[#0F172A]">
                    {stage.label}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-[#64748B]">
                  {stage.detail}
                </p>
              </motion.div>

              {idx < project.architectureStages.length - 1 && (
                <div
                  className="relative flex h-4 items-center justify-center"
                  aria-hidden="true"
                >
                  <div className="h-full w-[1.5px] bg-[#CBD5E1]" />
                  <motion.span
                    animate={{ y: [-6, 6], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 1.1,
                      delay: idx * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute h-2 w-2 rounded-full"
                    style={{ backgroundColor: accent }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.08)] bg-[#F1F5F9]">
      <div className="sm:hidden">
        <MobileVerticalFlow project={project} />
      </div>
      <motion.div style={{ y }} className="hidden aspect-[16/10] w-full will-change-transform sm:block">
        {project.id === "ecommerce-pipeline" ? (
          <EcommercePipelineIllustration />
        ) : (
          <MindTwinIllustration />
        )}
      </motion.div>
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
    <section id="work" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-20">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B5BDB]">
            Selected Work
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl">
            Projects
          </h2>
        </div>
        <p className="text-sm text-[#475569]">Tap any card for the full case study.</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <div key={project.id} id={`project-${project.id}`} className="flex">
            <Tilt3DCard
              glowColor={idx === 0 ? "rgba(59,91,219,0.12)" : "rgba(15,118,110,0.12)"}
              maxTilt={5}
              className="glass-panel flex w-full flex-col justify-between rounded-3xl p-5 sm:p-6"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openCaseStudy(project)}
                  className="block w-full text-left"
                >
                  <ProjectVisual project={project} />
                </button>
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B]">
                  <span>{project.image ? "Screenshot" : "Illustration"}</span>
                  <span>{project.year}</span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${project.status === "In progress"
                      ? "bg-[#E0E7FF] text-[#3B5BDB]"
                      : "bg-[#CCFBF1] text-[#0F766E]"
                      }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#0F172A] sm:text-2xl">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(project)}
                    className="text-left transition-colors hover:text-[#3B5BDB]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {project.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tools.slice(0, 5).map((tool) => (
                    <li
                      key={tool}
                      className="rounded-md bg-[#F1F5F9] px-2.5 py-1 font-mono text-[11px] text-[#334155]"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[rgba(15,23,42,0.08)] pt-4">
                <button
                  type="button"
                  onClick={() => openCaseStudy(project)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#3B5BDB]"
                >
                  Case Study
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#475569] transition-colors hover:text-[#3B5BDB]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </Tilt3DCard>
          </div>
        ))}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="light-case-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-end justify-center bg-[#0F172A]/45 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={closeCaseStudy}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[rgba(15,23,42,0.1)] bg-white p-5 pb-[calc(1.75rem+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(15,23,42,0.08)] pb-4">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B5BDB]">
                    {selected.status} · {selected.year}
                  </p>
                  <h3
                    id="light-case-title"
                    className="mt-1.5 break-words font-display text-2xl font-bold text-[#0F172A] sm:text-3xl"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeCaseStudy}
                  aria-label="Close case study"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(15,23,42,0.12)] text-[#0F172A] hover:border-[#3B5BDB] hover:text-[#3B5BDB]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {selected.plannedNote && (
                <div className="mt-4 rounded-xl bg-[#E0E7FF]/60 px-4 py-3 text-sm text-[#1E3A8A]">
                  <strong>In progress: </strong>
                  {selected.plannedNote}
                </div>
              )}

              <div className="mt-5 overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.08)]">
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
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B]">
                Original illustration — not a screenshot
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F7F8FA] p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B5BDB]">
                    Problem
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                    {selected.problem}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F7F8FA] p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E]">
                    Approach
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                    {selected.approach}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569]">
                    My Role
                  </h4>
                  <p className="mt-1 text-sm text-[#334155]">{selected.role}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569]">
                    Tools
                  </h4>
                  <p className="mt-1 font-mono text-xs text-[#0F172A]">
                    {selected.tools.join(" · ")}
                  </p>
                </div>
              </div>

              {selected.repoUrl && (
                <div className="mt-6 border-t border-[rgba(15,23,42,0.08)] pt-5">
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0F172A] px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-[#3B5BDB] sm:w-auto"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    View on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <EditorialRule className="mt-10 sm:mt-16" />
    </section>
  );
}
