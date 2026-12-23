import { GraduationCap } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { Tilt3DCard } from "./Tilt3DCard";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0F766E]">
            About
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A]">
            Data-focused student &amp; builder.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-[1.7] text-[#475569]">
            Final-year B.Tech AI &amp; Data Science student (2027, CGPA 8.28) building Python, SQL, and Power BI solutions. Co-Founder of{" "}
            <a
              href={SITE_CONFIG.links.vmakitec}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#3B5BDB] hover:underline"
            >
              Vmakitec
            </a>
            , seeking AI/ML and Data Science internships.
          </p>
        </div>

        <div className="lg:col-span-5">
          <Tilt3DCard
            glowColor="rgba(59,91,219,0.1)"
            maxTilt={4}
            className="glass-panel rounded-3xl p-5"
          >
            <div className="flex items-center gap-2 text-[#3B5BDB]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                Education
              </span>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-[#0F172A]">
              {SITE_CONFIG.degree}
            </p>
            <p className="mt-0.5 text-sm text-[#475569]">{SITE_CONFIG.college}</p>
            <p className="mt-2 font-mono text-xs text-[#0F766E]">
              2023 – 2027 · CGPA {SITE_CONFIG.cgpa} / {SITE_CONFIG.cgpaScale}
            </p>
          </Tilt3DCard>
        </div>
      </div>

      <EditorialRule className="mt-8 sm:mt-14" />
    </section>
  );
}
