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
import { Tilt3DCard } from "./Tilt3DCard";
import {
  EcommercePipelineIllustration,
  MindTwinIllustration,
} from "./ProjectIllustrations";

const STAGE_COLORS = ["#FF4D7D", "#00E5FF", "#9B5CFF", "#10F0A4"];

function MobileVerticalFlow({ project }: { project: Project }) {
  return (
    <div className="bg-[#090B1A] p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A2A7C8]">
        {project.id === "ecommerce-pipeline"
          ? "Live Pipeline · Mobile View"
          : "AI Digital Twin · Planned Scope"}
      </p>
      <div className="mt-4 flex flex-col">
        {project.architectureStages.map((stage, idx) => {
          const color = STAGE_COLORS[idx % STAGE_COLORS.length];
          return (
            <div key={stage.id} className="flex flex-col items-stretch">
              <div
                className="rounded-xl border bg-[#10132A] px-4 py-3"
                style={{ borderColor: `${color}66` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px]" style={{ color }}>
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A2A7C8]">
                    {project.status === "In progress" && idx >= 2
                      ? "Planned"
                      : "Active"}
                  </span>
                </div>
                <p className="mt-1 font-display text-sm font-semibold text-[#F5F6FF]">
                  {stage.label}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#A2A7C8]">
                  {stage.detail}
                </p>
              </div>
              {idx < project.architectureStages.length - 1 && (
                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <ArrowDown className="h-3.5 w-3.5" style={{ color }} />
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
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-[rgba(162,167,200,0.18)] bg-[#090B1A]"
    >
      <div className="sm:hidden">
        <MobileVerticalFlow project={project} />
      </div>

      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ y }}
        className="hidden aspect-[16/10] w-full will-change-transform sm:block"
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover"
          />
        ) : project.id === "ecommerce-pipeline" ? (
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
    <section
      id="work"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      <AnimatePresence>
        {canHover && cursor.active && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.16 }}
            style={{ left: cursor.x, top: cursor.y }}
            className="pointer-events-none fixed z-[90] hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#9B5CFF] px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#060711] shadow-[0_0_20px_rgba(0,229,255,0.4)] lg:block"
          >
            Explore
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="min-w-0 lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00E5FF]">
            01 / Selected Work
          </p>
          <LineReveal
            lines={["Projects built to turn", "data into signal."]}
            className="mt-3 font-display text-[clamp(2.2rem,5.5vw,4.2rem)] font-bold leading-[1.0] tracking-[-0.03em] text-[#F5F6FF]"
          />
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A2A7C8]">
            2 Case Studies · Interactive 3D Cards
          </p>
        </div>
      </div>

      <div className="mt-14 space-y-12 sm:space-y-16">
        {PROJECTS.map((project, idx) => {
          const reversed = idx % 2 === 1;
          const accent = idx === 0 ? "#00E5FF" : "#9B5CFF";
          const glow =
            idx === 0 ? "rgba(0, 229, 255, 0.16)" : "rgba(155, 92, 255, 0.2)";

          return (
            <div key={project.id} id={`project-${project.id}`}>
              <Tilt3DCard
                glowColor={glow}
                className="glass-panel rounded-3xl p-5 sm:p-8 lg:p-10"
              >
                <motion.article
                  layoutId={`spread-${project.id}`}
                  className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-10"
                >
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
                    <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A2A7C8]">
                      <span>
                        {project.image ? "Screenshot" : "Illustration"} · Fig.{" "}
                        {project.index}
                      </span>
                      <span>{project.year}</span>
                    </div>
                  </div>

                  <div
                    className={`flex min-w-0 flex-col items-start lg:col-span-5 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em]"
                        style={{
                          color: accent,
                          backgroundColor: `${accent}20`,
                        }}
                      >
                        {project.status}
                      </span>
                      <span className="font-mono text-[11px] text-[#A2A7C8]">
                        {project.index}
                      </span>
                    </div>

                    <h3 className="mt-4 break-words font-display text-[clamp(1.6rem,3vw,2.35rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F5F6FF]">
                      <button
                        type="button"
                        onClick={() => openCaseStudy(project)}
                        className="text-left transition-colors hover:text-[#00E5FF]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-base leading-[1.65] text-[#B8BCE0]">
                      {project.summary}
                    </p>

                    {project.status === "In progress" && (
                      <p className="mt-3 rounded-xl border border-[rgba(155,92,255,0.35)] bg-[rgba(155,92,255,0.1)] px-3.5 py-2.5 text-xs leading-relaxed text-[#E3D4FF]">
                        Final-year project in progress. Digital Twin ML alerts,
                        scheduling, notes, and encrypted messaging are planned
                        features.
                      </p>
                    )}

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-lg border border-[rgba(162,167,200,0.2)] bg-[#060711]/70 px-2.5 py-1 font-mono text-[11px] text-[#D8DCFF]"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openCaseStudy(project)}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#9B5CFF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#060711] transition-transform hover:scale-[1.03]"
                      >
                        Case Study
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[rgba(162,167,200,0.28)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F6FF] transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          GitHub
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              </Tilt3DCard>
            </div>
          );
        })}
      </div>

      {/* Case Study Modal with Back button support & safe areas */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-4dx-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-end justify-center bg-[#060711]/80 backdrop-blur-md sm:items-center sm:p-6"
            onClick={closeCaseStudy}
          >
            <motion.div
              layoutId={`spread-${selected.id}`}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl p-5 pb-[calc(1.75rem+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:p-9"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(162,167,200,0.16)] pb-5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00E5FF]">
                    Case Study {selected.index} · {selected.status}
                  </p>
                  <h3
                    id="case-study-4dx-title"
                    className="mt-2 break-words font-display text-2xl font-bold leading-tight text-[#F5F6FF] sm:text-4xl"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeCaseStudy}
                  aria-label="Close case study"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(162,167,200,0.24)] text-[#F5F6FF] transition-colors hover:border-[#FF4D7D] hover:text-[#FF4D7D]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {selected.plannedNote && (
                <div className="mt-5 rounded-xl border border-[rgba(155,92,255,0.4)] bg-[rgba(155,92,255,0.12)] px-4 py-3 text-sm leading-relaxed text-[#E9DDFF]">
                  <strong className="font-mono text-[11px] uppercase tracking-wider">
                    In progress:{" "}
                  </strong>
                  {selected.plannedNote}
                </div>
              )}

              <div className="mt-6 overflow-hidden rounded-2xl border border-[rgba(162,167,200,0.18)]">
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
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A2A7C8]">
                Original illustration — not a screenshot
              </p>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-[rgba(0,229,255,0.2)] bg-[#060711]/55 p-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00E5FF]">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-[1.7] text-[#C8CCE8]">
                    {selected.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-[rgba(155,92,255,0.24)] bg-[#060711]/55 p-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B5CFF]">
                    Approach
                  </h4>
                  <p className="mt-2 text-sm leading-[1.7] text-[#C8CCE8]">
                    {selected.approach}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#10F0A4]">
                    My Role
                  </h4>
                  <p className="mt-2 text-sm leading-[1.7] text-[#C8CCE8]">
                    {selected.role}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF4D7D]">
                    Tools
                  </h4>
                  <p className="mt-2 break-words font-mono text-xs leading-loose text-[#F5F6FF]">
                    {selected.tools.join(" · ")}
                  </p>
                </div>
              </div>

              {selected.repoUrl && (
                <div className="mt-8 border-t border-[rgba(162,167,200,0.14)] pt-6">
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] via-[#9B5CFF] to-[#FF4D7D] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#060711] sm:w-auto"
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

      <EditorialRule className="mt-20" />
    </section>
  );
}
