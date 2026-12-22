"use client";

import { motion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS } from "@/content/site";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative border-t border-[rgba(244,241,234,0.08)] px-6 py-24 sm:px-10 md:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7C5CFF]">
            05 / Certifications
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F1EA]">
            Verified learning milestones.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-[rgba(244,241,234,0.1)] bg-[#111119] p-6 transition-colors hover:border-[rgba(244,241,234,0.22)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: `${cert.accent}1f`,
                      color: cert.accent,
                    }}
                  >
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="flex items-center gap-2">
                    {cert.badge && (
                      <span className="rounded-full bg-[rgba(110,231,249,0.14)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#6EE7F9]">
                        {cert.badge}
                      </span>
                    )}
                    <span className="font-mono text-xs text-[#A3A1AD]">
                      {cert.date}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-[#F4F1EA]">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#A3A1AD]">
                  {cert.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A3A1AD]">
                  {cert.description}
                </p>
              </div>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-[#F4F1EA] underline-offset-4 hover:text-[#6EE7F9] hover:underline"
                >
                  Verify credential
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
