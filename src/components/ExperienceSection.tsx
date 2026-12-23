"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";
import { Tilt3DCard } from "./Tilt3DCard";

const EXP_COLORS = ["#00E5FF", "#9B5CFF", "#10F0A4"];

export function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 70%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#10F0A4]">
          04 / Experience
        </p>
        <LineReveal
          lines={["Ventures, analytics work", "& internships."]}
          className="mt-3 font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#F5F6FF]"
        />
      </div>

      <div ref={ref} className="relative mt-14 pl-7 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute bottom-3 left-2 top-3 w-[1px] bg-[rgba(162,167,200,0.18)] sm:left-3"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScale }}
          className="absolute bottom-3 left-2 top-3 w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#00E5FF] via-[#9B5CFF] to-[#10F0A4] sm:left-[11px]"
        />

        <div className="space-y-7">
          {EXPERIENCE.map((item, idx) => {
            const color = EXP_COLORS[idx % EXP_COLORS.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#060711] sm:-left-[34px]"
                  style={{ backgroundColor: color, boxShadow: `0 0 14px ${color}` }}
                />

                <Tilt3DCard
                  glowColor={`${color}22`}
                  maxTilt={4}
                  className="glass-panel rounded-3xl p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em]"
                      style={{ color, backgroundColor: `${color}1f` }}
                    >
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-[#A2A7C8]">
                      {item.period}
                      {item.location ? ` · ${item.location}` : ""}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="break-words font-display text-xl font-bold text-[#F5F6FF] sm:text-2xl">
                      {item.role}
                    </h3>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 font-mono text-xs text-[#00E5FF] hover:underline"
                      >
                        vmakitec.tech
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="mt-1 text-sm font-medium text-[#A2A7C8]">
                    {item.organization}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-[1.68] text-[#C8CCE8]">
                    {item.summary.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <EditorialRule className="mt-20" />
    </section>
  );
}
