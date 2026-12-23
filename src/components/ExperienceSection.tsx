import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { Tilt3DCard } from "./Tilt3DCard";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0F766E]">
        Experience
      </p>
      <h2 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A]">
        Highlights
      </h2>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        {EXPERIENCE.map((item) => (
          <Tilt3DCard
            key={item.id}
            glowColor="rgba(15,118,110,0.1)"
            maxTilt={4}
            className="glass-panel flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[#3B5BDB]">
                  {item.type}
                </span>
                <span className="font-mono text-[11px] text-[#64748B]">
                  {item.period}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-[#0F172A]">
                {item.role}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#475569]">
                {item.organization}
              </p>

              {/* Single high-signal summary point per role */}
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {item.summary[0]}
              </p>
            </div>

            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#3B5BDB] hover:underline"
              >
                vmakitec.tech
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </Tilt3DCard>
        ))}
      </div>

      <EditorialRule className="mt-8 sm:mt-14" />
    </section>
  );
}
