import { CERTIFICATIONS } from "@/content/site";
import { SpotlightCard } from "./SpotlightCard";

export function CertificationsSection() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8E8E93]">
        Certifications
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7] sm:text-3xl">
        Credentials
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {CERTIFICATIONS.map((cert) => (
          <SpotlightCard key={cert.id} className="rounded-2xl p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#8E8E93]">
                {cert.issuer}
              </span>
              <span className="font-mono text-xs text-[#8E8E93]">
                {cert.date}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-medium tracking-[-0.015em] text-[#F5F5F7]">
              {cert.title}
            </h3>
            {cert.distinction && (
              <span className="mt-3 inline-block rounded-full bg-[#2F6BFF]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#7CA2FF]">
                {cert.distinction}
              </span>
            )}
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
