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
    <div className="min-h-screen bg-[#07070A] px-4 py-10 text-[#F4F1EA] sm:px-6 print:bg-white print:p-0 print:text-[#111]">
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A3A1AD] transition-colors hover:text-[#F4F1EA]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-[#A3A1AD] sm:inline">
            Public copy · Phone omitted
          </span>
          <PrintButton />
        </div>
      </div>

      <article className="mx-auto max-w-4xl rounded-3xl border border-[rgba(244,241,234,0.12)] bg-[#111119] p-8 shadow-2xl sm:p-12 print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        <header className="border-b border-[rgba(244,241,234,0.12)] pb-6 print:border-neutral-300">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl print:text-black">
            {SITE_CONFIG.name}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-[#6EE7F9] print:text-neutral-700">
            {SITE_CONFIG.roleTitle}
          </p>
          <p className="mt-2 font-mono text-xs text-[#A3A1AD] print:text-neutral-600">
            {SITE_CONFIG.email} · {SITE_CONFIG.location} ·{" "}
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              LinkedIn
            </a>{" "}
            ·{" "}
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              GitHub
            </a>
          </p>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5C39] print:text-black print:font-bold">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#A3A1AD] print:text-neutral-800">
            {ABOUT_CONTENT.paragraphs[0]} {ABOUT_CONTENT.paragraphs[2]}
          </p>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5C39] print:text-black print:font-bold">
            Education
          </h2>
          <div className="mt-3 space-y-3">
            {ABOUT_CONTENT.education.map((edu) => (
              <div key={edu.degree} className="text-sm">
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#F4F1EA] print:text-black">
                  <span>{edu.degree}</span>
                  <span className="font-mono text-xs font-normal text-[#A3A1AD] print:text-neutral-600">
                    {edu.period}
                  </span>
                </div>
                <p className="text-[#A3A1AD] print:text-neutral-700">
                  {edu.institution} · {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5C39] print:text-black print:font-bold">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2 text-sm">
            {SKILL_CATEGORIES.map((cat) => (
              <p key={cat.id} className="text-[#A3A1AD] print:text-neutral-800">
                <strong className="text-[#F4F1EA] print:text-black">
                  {cat.label}:
                </strong>{" "}
                {cat.skills.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5C39] print:text-black print:font-bold">
            Projects
          </h2>
          <div className="mt-3 space-y-5">
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-[#F4F1EA] print:text-black">
                    {proj.title}{" "}
                    <span className="font-mono text-xs font-normal text-[#A3A1AD] print:text-neutral-600">
                      ({proj.status})
                    </span>
                  </h3>
                  <span className="font-mono text-[11px] text-[#A3A1AD] print:text-neutral-600">
                    {proj.tools.join(", ")}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#A3A1AD] print:text-neutral-800">
                  {proj.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5C39] print:text-black print:font-bold">
            Experience
          </h2>
          <div className="mt-3 space-y-5">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="text-sm">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-semibold text-[#F4F1EA] print:text-black">
                    {exp.role} — {exp.organization}
                  </h3>
                  <span className="font-mono text-xs text-[#A3A1AD] print:text-neutral-600">
                    {exp.type} · {exp.period}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#A3A1AD] print:text-neutral-800">
                  {exp.summary.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5C39] print:text-black print:font-bold">
            Certifications
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#A3A1AD] print:text-neutral-800">
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}>
                <strong className="text-[#F4F1EA] print:text-black">
                  {c.title}
                </strong>{" "}
                — {c.issuer}
                {c.badge ? `, ${c.badge}` : ""} ({c.date})
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5C39] print:text-black print:font-bold">
            Languages
          </h2>
          <p className="mt-2 text-sm text-[#A3A1AD] print:text-neutral-800">
            {ABOUT_CONTENT.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
          </p>
        </section>
      </article>
    </div>
  );
}
