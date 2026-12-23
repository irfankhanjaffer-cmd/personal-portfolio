import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/content/site";
import { EditorialRule } from "./EditorialRule";

export function CertificationsSection() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B5BDB]">
        Certifications
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.id}
            className="glass-panel flex flex-col justify-between gap-2 rounded-2xl p-4 sm:flex-row sm:items-start sm:gap-4 sm:p-5"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E0E7FF] text-[#3B5BDB]">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="break-words text-sm font-semibold text-[#0F172A] sm:text-base">
                  {cert.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[#64748B]">
                  {cert.issuer}
                  {cert.distinction ? ` · ${cert.distinction}` : ""}
                </p>
              </div>
            </div>
            <span className="shrink-0 pl-12 font-mono text-[11px] text-[#64748B] sm:pl-0">
              {cert.date}
            </span>
          </div>
        ))}
      </div>

      <EditorialRule className="mt-8 sm:mt-14" />
    </section>
  );
}
