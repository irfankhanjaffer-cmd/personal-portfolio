"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { LineReveal } from "./LineReveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      <EditorialRule className="mb-14" />

      <div className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
          04 / Experience
        </p>
        <LineReveal
          lines={["Ventures, analytics work", "& internships."]}
          className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.2rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#111111]"
        />
      </div>

      <div className="mt-14 divide-y divide-[rgba(17,17,17,0.14)] border-y border-[rgba(17,17,17,0.14)]">
        {EXPERIENCE.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12"
          >
            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#2F4BFF]">
                {item.type}
              </p>
              <p className="mt-1.5 font-mono text-xs text-[#66645F]">
                {item.period}
              </p>
              {item.location && (
                <p className="mt-0.5 font-mono text-[11px] text-[#66645F]">
                  {item.location}
                </p>
              )}
            </div>

            <div className="min-w-0 lg:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="break-words font-serif text-3xl font-normal text-[#111111]">
                  {item.role}
                </h3>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#111111] underline underline-offset-4 transition-colors hover:text-[#2F4BFF]"
                  >
                    vmakitec.tech
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <p className="mt-1 text-sm font-medium text-[#66645F]">
                {item.organization}
              </p>

              <ul className="mt-5 space-y-2 text-sm leading-[1.7] text-[#111111]/85 sm:text-base">
                {item.summary.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#2F4BFF]"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              {item.tags && (
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#66645F]">
                  {item.tags.join(" · ")}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
