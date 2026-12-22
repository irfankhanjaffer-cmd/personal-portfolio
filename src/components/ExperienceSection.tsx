"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/content/site";

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative border-t border-[rgba(244,241,234,0.08)] px-6 py-24 sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6EE7F9]">
            04 / Experience
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F1EA]">
            Roles, ventures &amp; internships.
          </h2>
        </div>

        <div ref={containerRef} className="relative mt-16 pl-7 sm:pl-10">
          {/* Base track line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-[1px] bg-[rgba(244,241,234,0.12)] sm:left-3"
          />
          {/* Scroll-drawn active line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute bottom-2 left-2 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#FF5C39] via-[#6EE7F9] to-[#7C5CFF] sm:left-[11px]"
          />

          <div className="space-y-12">
            {EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-2 h-3 w-3 rounded-full border-2 border-[#07070A] sm:-left-[34px]"
                  style={{ backgroundColor: item.accent }}
                />

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.15em]"
                        style={{
                          color: item.accent,
                          backgroundColor: `${item.accent}1a`,
                        }}
                      >
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-[#A3A1AD]">
                        {item.period}
                      </span>
                      {item.location && (
                        <span className="font-mono text-xs text-[#A3A1AD]/80">
                          · {item.location}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F1EA]">
                      {item.role}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#A3A1AD]">
                      <span>{item.organization}</span>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#FF5C39] hover:underline"
                        >
                          vmakitec.tech
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <ul className="mt-4 max-w-3xl space-y-2 text-sm leading-relaxed text-[#A3A1AD] sm:text-base">
                  {item.summary.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#F4F1EA]/40"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {item.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[rgba(244,241,234,0.1)] bg-[#111119] px-2.5 py-1 font-mono text-[11px] text-[#A3A1AD]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
