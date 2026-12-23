"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { PROJECTS, type Project } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";
import {
  EcommercePipelineIllustration,
  MindTwinIllustration,
} from "./ProjectIllustrations";

/** Crisp vertical schematic displayed on phones (< sm) so every label stays legible */
function MobileVerticalFlow({ project }: { project: Project }) {
  return (
    <div className="bg-[#ECE9E2] p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#66645F]">
        {project.id === "ecommerce-pipeline"
          ? "Pipeline Schematic · Vertical View"
          : "Planned System Diagram · In Progress"}
      </p>
      <div className="mt-4 flex flex-col">
        {project.architectureStages.map((stage, idx) => (
          <div key={stage.id} className="flex flex-col items-stretch">
            <div className="border border-[rgba(17,17,17,0.16)] bg-[#F4F2ED] px-4 py-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[#2F4BFF]">
                  0{idx + 1}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#66645F]">
                  {project.status === "In progress" && idx >= 2
                    ? "Planned"
                    : "Stage"}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#111111]">
                {stage.label}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#66645F]">
                {stage.detail}
              </p>
            </div>
            {idx < project.architectureStages.length - 1 && (
              <div className="flex justify-center py-1.5" aria-hidden="true">
                <ArrowDown className="h-3.5 w-3.5 text-[#2F4BFF]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  if (project.image) {
    return (
      <div
        ref={ref}
        className="overflow-hidden border border-[rgba(17,17,17,0.14)] bg-[#ECE9E2]"
      >
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ y }}
          className="aspect-[16/10] w-full will-change-transform"
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="overflow-hidden border border-[rgba(17,17,17,0.14)] bg-[#ECE9E2]"
    >
      {/* Readable vertical flow on small phones */}
      <div className="sm:hidden">
        <MobileVerticalFlow project={project} />
      </div>

      {/* Full editorial SVG schematic on tablet & desktop */}
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ y }}
        className="hidden aspect-[16/10] w-full will-change-transform sm:block"
      >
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
  const [canHover, setCanHover] = useState(false);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    setCanHover(
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    );
  }, []);

  const openCaseStudy = (project: Project) => {
    setSelected(project);
    try {
      window.history.pushState(
        { caseStudy: project.id },
        "",
        `#case-${project.id}`
      );
    } catch {
      // ignore history errors
    }
  };

  const closeCaseStudy = () => {
    setSelected(null);
    if (window.location.hash.startsWith("#case-")) {
      try {
        window.history.back();
      } catch {
        // ignore history errors
      }
    }
  };

  useEffect(() => {
    const onPopState = () => {
      if (!window.location.hash.startsWith("#case-")) {
        setSelected(null);
      }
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
    <section
      id="work"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-32 lg:px-12"
    >
      {/* Desktop-only custom "View" cursor label (strictly fine pointer devices) */}
      <AnimatePresence>
        {canHover && cursor.active && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.16 }}
            style={{
              left: cursor.x,
              top: cursor.y,
            }}
            className="pointer-events-none fixed z-[90] hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2F4BFF] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F2ED] lg:block"
          >
            View
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="min-w-0 lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
            01 / Selected Work
          </p>
          <LineReveal
            lines={["Editorial spreads", "of things I've built."]}
            className="mt-4 font-serif text-[clamp(2.4rem,6.5vw,5.2rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#111111]"
          />
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#66645F]">
            2 Case Studies · Tap any spread
          </p>
        </div>
      </div>

      <div className="mt-12 space-y-20 sm:mt-16 lg:space-y-32">
        {PROJECTS.map((project, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div key={project.id} id={`project-${project.id}`}>
              <EditorialRule className="mb-8 sm:mb-10" />

              <motion.article
                layoutId={`spread-${project.id}`}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                {/* Large visual spread */}
                <div
                  className={`min-w-0 cursor-pointer lg:col-span-7 ${
                    reversed ? "lg:order-2" : ""
                  }`}
                  onClick={() => openCaseStudy(project)}
                  onMouseMove={(e) => {
                    if (!canHover) return;
                    setCursor({ x: e.clientX, y: e.clientY, active: true });
                  }}
                  onMouseLeave={() =>
                    setCursor((prev) => ({ ...prev, active: false }))
                  }
                >
                  <ProjectVisual project={project} />
                  <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#66645F]">
                    <span>
                      {project.image ? "Screenshot" : "Illustration"} · Fig.{" "}
                      {project.index}
                    </span>
                    <span>{project.year}</span>
                  </div>
                </div>

                {/* Editorial metadata & summary */}
                <div
                  className={`flex min-w-0 flex-col items-start lg:col-span-5 ${
                    reversed ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[#66645F]">{project.index}</span>
                    <span className="text-[#66645F]">·</span>
                    <span
                      className={
                        project.status === "In progress"
                          ? "text-[#2F4BFF]"
                          : "text-[#111111]"
                      }
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-4 break-words font-serif text-[clamp(1.9rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#111111]">
                    <button
                      type="button"
                      onClick={() => openCaseStudy(project)}
                      className="text-left transition-colors hover:text-[#2F4BFF]"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-4 text-base leading-[1.65] text-[#66645F]">
                    {project.summary}
                  </p>

                  {project.status === "In progress" && (
                    <p className="mt-3 border-l-2 border-[#2F4BFF] pl-3 text-sm leading-relaxed text-[#66645F] sm:text-xs">
                      Final-year project in progress. Digital Twin ML alerts,
                      scheduling, notes, and encrypted messaging are planned
                      features.
                    </p>
                  )}

                  <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#111111]">
                    {project.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => openCaseStudy(project)}
                      className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#111111] pb-1 font-mono text-xs uppercase tracking-[0.16em] text-[#111111] transition-colors hover:border-[#2F4BFF] hover:text-[#2F4BFF]"
                    >
                      Read Case Study
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#66645F] transition-colors hover:text-[#111111]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            </div>
          );
        })}
      </div>

      {/* Shared-transition Case Study Modal / Sheet */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="editorial-case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-end justify-center bg-[#111111]/45 backdrop-blur-[2px] sm:items-center sm:p-6"
            onClick={closeCaseStudy}
          >
            <motion.div
              layoutId={`spread-${selected.id}`}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92dvh] w-full max-w-4xl overflow-y-auto border border-[rgba(17,17,17,0.16)] bg-[#F4F2ED] p-5 pb-[calc(1.75rem+env(safe-area-inset-bottom))] shadow-2xl sm:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(17,17,17,0.14)] pb-5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
                    Case Study {selected.index} ·{" "}
                    <span
                      className={
                        selected.status === "In progress"
                          ? "text-[#2F4BFF]"
                          : "text-[#111111]"
                      }
                    >
                      {selected.status}
                    </span>
                  </p>
                  <h3
                    id="editorial-case-study-title"
                    className="mt-2 break-words font-serif text-3xl leading-[1.06] text-[#111111] sm:text-5xl"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeCaseStudy}
                  aria-label="Close case study"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[rgba(17,17,17,0.18)] text-[#111111] transition-colors hover:border-[#2F4BFF] hover:text-[#2F4BFF]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {selected.plannedNote && (
                <div className="mt-5 border-l-2 border-[#2F4BFF] bg-[#ECE9E2] px-4 py-3 text-sm leading-relaxed text-[#111111]">
                  <strong className="font-mono text-[11px] uppercase tracking-wider">
                    In progress:{" "}
                  </strong>
                  {selected.plannedNote}
                </div>
              )}

              <div className="mt-6 overflow-hidden border border-[rgba(17,17,17,0.14)]">
                {selected.image ? (
                  <img
                    src={selected.image}
                    alt={selected.imageAlt}
                    className="aspect-[16/9] w-full object-cover"
                  />
                ) : (
                  <>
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
                  </>
                )}
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#66645F]">
                {selected.image
                  ? "Project screenshot"
                  : "Original illustration — not a screenshot"}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2F4BFF]">
                    Problem
                  </h4>
                  <p className="mt-2 text-base leading-[1.7] text-[#111111]/85 sm:text-sm">
                    {selected.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2F4BFF]">
                    Approach
                  </h4>
                  <p className="mt-2 text-base leading-[1.7] text-[#111111]/85 sm:text-sm">
                    {selected.approach}
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-[rgba(17,17,17,0.12)] pt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
                  Architecture
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
                  {selected.architectureStages.map((stage, i) => (
                    <div
                      key={stage.id}
                      className="border border-[rgba(17,17,17,0.14)] bg-[#ECE9E2]/60 p-3.5"
                    >
                      <span className="font-mono text-[10px] text-[#2F4BFF]">
                        0{i + 1}
                      </span>
                      <p className="mt-1 text-sm font-medium text-[#111111]">
                        {stage.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[#66645F]">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-7 border-t border-[rgba(17,17,17,0.12)] pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
                    My Role
                  </h4>
                  <p className="mt-2 text-base leading-[1.7] text-[#111111]/85 sm:text-sm">
                    {selected.role}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
                    Tools
                  </h4>
                  <p className="mt-2 break-words font-mono text-xs leading-loose text-[#111111]">
                    {selected.tools.join(" · ")}
                  </p>
                </div>
              </div>

              {selected.repoUrl && (
                <div className="mt-8 border-t border-[rgba(17,17,17,0.12)] pt-6">
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#111111] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F2ED] transition-colors hover:bg-[#2F4BFF] sm:w-auto"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    View Repository on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
