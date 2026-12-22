"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Github,
  Layers,
  X,
} from "lucide-react";
import { PROJECTS, type Project } from "@/content/site";

function PipelineFlow({
  stages,
  compact = false,
}: {
  stages: Project["architectureStages"];
  compact?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${
        compact ? "lg:grid-cols-4" : "lg:grid-cols-4"
      }`}
    >
      {stages.map((stage, idx) => (
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: idx * 0.08 }}
          className="relative flex flex-col justify-between rounded-xl border border-[rgba(244,241,234,0.1)] bg-[#07070A]/75 p-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: stage.accent }}
              >
                0{idx + 1}
              </span>
              {idx < stages.length - 1 && (
                <ArrowRight
                  className="hidden h-3.5 w-3.5 text-[#A3A1AD]/60 lg:block"
                  aria-hidden="true"
                />
              )}
            </div>
            <p className="mt-2 font-display text-sm font-semibold text-[#F4F1EA]">
              {stage.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#A3A1AD]">
              {stage.detail}
            </p>
          </div>
          {/* Animated subtle progress signal bar */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 + idx * 0.12, ease: "easeOut" }}
            className="mt-3 h-[2px] w-full origin-left rounded-full opacity-80"
            style={{ backgroundColor: stage.accent }}
          />
        </motion.div>
      ))}
    </div>
  );
}

function ProjectVisualPreview({ project }: { project: Project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.screenshotPath && !imgFailed) {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[rgba(244,241,234,0.1)] bg-[#07070A]">
        <img
          src={project.screenshotPath}
          alt={project.screenshotAlt}
          onError={() => setImgFailed(true)}
          className="h-56 w-full object-cover sm:h-64"
        />
      </div>
    );
  }

  // Clean architectural fallback preview when screenshot file isn't added yet
  return (
    <div className="relative flex h-52 flex-col justify-between overflow-hidden rounded-xl border border-[rgba(244,241,234,0.1)] bg-[#07070A] p-5 sm:h-60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: project.accent }}
      />
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A3A1AD]">
          Architecture View
        </span>
        <Layers className="h-4 w-4" style={{ color: project.accent }} aria-hidden="true" />
      </div>

      {/* Minimal abstract data signal bars */}
      <div className="relative my-4 flex items-end gap-2" aria-hidden="true">
        {[34, 58, 42, 76, 62, 88, 54, 72, 95, 68, 46, 82].map((h, idx) => (
          <motion.span
            key={idx}
            initial={{ height: 6 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: idx * 0.04, ease: "easeOut" }}
            className="flex-1 rounded-t-sm opacity-75"
            style={{
              backgroundColor:
                idx % 4 === 0 ? project.accent : "rgba(244,241,234,0.18)",
              maxHeight: "96px",
            }}
          />
        ))}
      </div>

      <p className="relative font-mono text-[11px] text-[#A3A1AD]">
        {project.shortTitle} · {project.status}
      </p>
    </div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="relative border-t border-[rgba(244,241,234,0.08)] px-6 py-24 sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5C39]">
              03 / Selected Work
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F1EA]">
              Projects &amp; case studies.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A3A1AD]">
            Every project opens into a full case study covering problem, architecture flow, tools, and my contribution.
          </p>
        </div>

        <div className="mt-14 space-y-10">
          {PROJECTS.map((project) => (
            <motion.article
              key={project.id}
              id={`project-${project.id}`}
              layoutId={`project-card-${project.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-3xl border border-[rgba(244,241,234,0.1)] bg-[#111119] p-6 transition-colors duration-300 hover:border-[rgba(244,241,234,0.22)] sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-[#A3A1AD]">
                      {project.index}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A1AD]">
                      {project.category}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                        project.status === "In progress"
                          ? "bg-[rgba(124,92,255,0.18)] text-[#c4b5fd]"
                          : "bg-[rgba(110,231,249,0.14)] text-[#6EE7F9]"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F4F1EA] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#A3A1AD]">
                    {project.tagline}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-md border border-[rgba(244,241,234,0.1)] bg-[#07070A]/60 px-2.5 py-1 font-mono text-xs text-[#F4F1EA]/90"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F4F1EA] px-5 py-2.5 text-sm font-semibold text-[#07070A] transition-colors duration-200 hover:bg-[#FF5C39]"
                    >
                      Open Case Study
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,241,234,0.18)] px-5 py-2.5 text-sm font-medium text-[#F4F1EA] transition-colors hover:border-[#F4F1EA]/50"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        View on GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <ProjectVisualPreview project={project} />
                </div>
              </div>

              {/* Animated flow diagram */}
              <div className="mt-8 border-t border-[rgba(244,241,234,0.08)] pt-7">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A3A1AD]">
                  Pipeline / Architecture Flow
                </p>
                <PipelineFlow stages={project.architectureStages} compact />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[rgba(244,241,234,0.14)] bg-[#111119] p-6 shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(244,241,234,0.08)] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3A1AD]">
                      {selected.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                        selected.status === "In progress"
                          ? "bg-[rgba(124,92,255,0.2)] text-[#c4b5fd]"
                          : "bg-[rgba(110,231,249,0.14)] text-[#6EE7F9]"
                      }`}
                    >
                      {selected.status}
                    </span>
                  </div>
                  <h3
                    id="case-study-title"
                    className="mt-2 font-display text-2xl font-semibold text-[#F4F1EA] sm:text-3xl"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(244,241,234,0.14)] text-[#F4F1EA] transition-colors hover:border-[#FF5C39] hover:text-[#FF5C39]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selected.plannedNote && (
                <div className="mt-5 rounded-xl border border-[rgba(124,92,255,0.3)] bg-[rgba(124,92,255,0.1)] p-4 text-sm leading-relaxed text-[#e4ddff]">
                  <strong className="font-mono text-[11px] uppercase tracking-wider">
                    Status note:{" "}
                  </strong>
                  {selected.plannedNote}
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6EE7F9]">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A1AD]">
                    {selected.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF5C39]">
                    Approach
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A1AD]">
                    {selected.approach}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4F1EA]">
                  My Contribution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A3A1AD]">
                  {selected.contribution}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3A1AD]">
                  Architecture Flow
                </h4>
                <PipelineFlow stages={selected.architectureStages} />
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3A1AD]">
                  Key Scope &amp; Deliverables
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#F4F1EA]/90">
                  {selected.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: selected.accent }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(244,241,234,0.08)] pt-5">
                <div className="flex flex-wrap gap-2">
                  {selected.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[rgba(244,241,234,0.12)] px-2.5 py-1 font-mono text-[11px] text-[#A3A1AD]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF5C39] px-5 py-2 text-sm font-semibold text-[#07070A] hover:bg-[#ff7152]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub Repository
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
