"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/content/site";
import { SpotlightCard } from "./SpotlightCard";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8E8E93]">
          Experience
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
          Roles &amp; Ventures
        </h2>
      </div>

      <div className="mt-10 space-y-4">
        {EXPERIENCE.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
          >
            <SpotlightCard className="rounded-3xl p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="break-words text-lg font-semibold tracking-[-0.015em] text-[#F5F5F7] sm:text-xl">
                      {item.role}
                    </h3>
                    <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-[#C7C7CC]">
                      {item.type}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#8E8E93]">
                    <span>{item.organization}</span>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[#2F6BFF] hover:underline"
                      >
                        vmakitec.tech
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="shrink-0 font-mono text-xs text-[#8E8E93]">
                  {item.period}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
              </div>

              <ul className="mt-4 space-y-1.5 text-sm leading-[1.68] text-[#C7C7CC]">
                {item.summary.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8E8E93]"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
