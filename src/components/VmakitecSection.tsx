"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { VMAKITEC_CONTENT } from "@/content/site";
import { MagneticButton } from "./MagneticButton";

export function VmakitecSection() {
  return (
    <section
      id="vmakitec"
      className="relative border-t border-[rgba(244,241,234,0.08)] px-6 py-20 sm:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[rgba(244,241,234,0.12)] bg-[#111119] p-7 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,92,57,0.16),transparent_70%)]"
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5C39]">
                  {VMAKITEC_CONTENT.eyebrow}
                </p>
                <span className="rounded-full border border-[rgba(244,241,234,0.16)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F4F1EA]">
                  {VMAKITEC_CONTENT.badge}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F4F1EA] sm:text-3xl">
                {VMAKITEC_CONTENT.title}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A3A1AD] sm:text-base">
                {VMAKITEC_CONTENT.summary}
              </p>

              <div className="mt-6">
                <MagneticButton
                  href={VMAKITEC_CONTENT.url}
                  external
                  className="rounded-full border border-[rgba(244,241,234,0.2)] bg-[#07070A] px-5 py-2.5 text-sm font-medium text-[#F4F1EA] hover:border-[#FF5C39] hover:text-[#FF5C39]"
                >
                  Visit vmakitec.tech
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {VMAKITEC_CONTENT.services.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-3 rounded-xl border border-[rgba(244,241,234,0.08)] bg-[#07070A]/65 px-4 py-3 text-sm text-[#F4F1EA]/90"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5C39]"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
