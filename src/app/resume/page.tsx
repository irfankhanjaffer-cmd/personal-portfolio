import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  ABOUT_CONTENT,
  CERTIFICATIONS,
  EXPERIENCE,
  PROJECTS,
  SITE_CONFIG,
  SKILL_CATEGORIES,
} from "@/content/site";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: `Public Resume — ${SITE_CONFIG.name}`,
  description:
    "Public redacted resume for Irfan Khan J (phone number intentionally excluded).",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#F4F2ED] px-4 py-10 text-[#111111] sm:px-6 print:bg-white print:p-0">
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#66645F] transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </Link>
        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[11px] uppercase tracking-wider text-[#66645F] sm:inline">
            Public copy · No phone number
          </span>
          <PrintButton />
        </div>
      </div>

      <article className="mx-auto max-w-4xl border border-[rgba(17,17,17,0.16)] bg-white p-6 sm:p-12 print:max-w-none print:border-0 print:p-0">
        <header className="border-b border-[#111111] pb-5">
          <h1 className="font-serif text-4xl font-normal tracking-tight text-[#111111] sm:text-5xl">
            {SITE_CONFIG.name}
          </h1>
          <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#2F4BFF] print:text-neutral-700">
            AI/ML and Data Science Intern · Python, SQL, Power BI
          </p>
          <p className="mt-2 break-words font-mono text-xs leading-relaxed text-[#66645F] print:text-neutral-700">
            {SITE_CONFIG.location} · {SITE_CONFIG.email} ·{" "}
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              linkedin.com/in/irfan-khan-2b620a2b2
            </a>{" "}
            ·{" "}
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              github.com/irfankhanjaffer-cmd
            </a>
          </p>
          <p className="mt-1 break-all font-mono text-xs text-[#66645F] print:text-neutral-700">
            Portfolio:{" "}
            <a
              href={SITE_CONFIG.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              personal-portfolio-eta-cyan-95.vercel.app
            </a>
          </p>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111]">
            Professional Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#333]">
            Final-year B.Tech Artificial Intelligence and Data Science student
            (graduating 2027, CGPA 8.28) with project experience in Python, SQL
            and data analysis, from data cleaning and feature engineering to
            Power BI dashboards. Building MindTwin, an AI mental health
            monitoring platform, as a final-year project. Oracle Certified
            Agentic AI Foundations Associate and Co-Founder of Vmakitec. Seeking
            AI/ML and Data Science internships.
          </p>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111]">
            Technical Skills
          </h2>
          <div className="mt-2.5 space-y-1.5 text-sm text-[#333]">
            {SKILL_CATEGORIES.map((cat) => (
              <p key={cat.id}>
                <strong className="text-[#111111]">{cat.label}:</strong>{" "}
                {cat.skills.map((s) => s.name).join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111]">
            Experience
          </h2>
          <div className="mt-2.5 space-y-4 text-sm">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-semibold text-[#111111]">
                    {exp.role} | {exp.organization}
                  </h3>
                  <span className="font-mono text-xs text-[#66645F]">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-[#333]">
                  {exp.summary.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111]">
            Projects
          </h2>
          <div className="mt-2.5 space-y-4 text-sm">
            {PROJECTS.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-semibold text-[#111111]">
                    {proj.title}{" "}
                    <span className="font-mono text-xs font-normal text-[#66645F]">
                      ({proj.status})
                    </span>
                  </h3>
                  <span className="font-mono text-[11px] text-[#66645F]">
                    {proj.tools.join(", ")}
                  </span>
                </div>
                {proj.repoUrl && (
                  <p className="mt-0.5 break-all font-mono text-[11px] text-[#66645F]">
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      github.com/irfankhanjaffer-cmd/E-Commerce-Pipeline-Python-SQL-PowerBI
                    </a>
                  </p>
                )}
                <ul className="mt-1 list-disc space-y-1 pl-5 text-[#333]">
                  {proj.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111]">
            Education
          </h2>
          <div className="mt-2.5 space-y-3 text-sm">
            {ABOUT_CONTENT.education.map((edu) => (
              <div key={edu.degree}>
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#111111]">
                  <span>{edu.degree}</span>
                  <span className="font-mono text-xs font-normal text-[#66645F]">
                    {edu.period}
                  </span>
                </div>
                <p className="text-[#444]">
                  {edu.institution} · {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111]">
            Certifications
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#333]">
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}>
                <strong className="text-[#111111]">{c.title}</strong> —{" "}
                {c.issuer}
                {c.distinction ? `, ${c.distinction}` : ""} ({c.date})
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111]">
            Languages
          </h2>
          <p className="mt-2 text-sm text-[#333]">
            {ABOUT_CONTENT.languages
              .map((l) => `${l.name} (${l.level})`)
              .join(", ")}
          </p>
        </section>
      </article>
    </div>
  );
}
