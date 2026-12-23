import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/content/site";
import { EditorialRule } from "./EditorialRule";
import { Tilt3DCard } from "./Tilt3DCard";

export function CertificationsSection() {
  const colors = ["#FF4D7D", "#00E5FF"];
  return (
    <section
      id="certifications"
      className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16 lg:px-12"
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFB800]">
        05 / Certifications
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold text-[#F5F6FF] sm:text-4xl">
        Credentials
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, i) => {
          const color = colors[i % colors.length];
          return (
            <Tilt3DCard
              key={cert.id}
              glowColor={`${color}26`}
              maxTilt={5}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${color}22`, color }}
                >
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-[#A2A7C8]">
                  {cert.date}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#F5F6FF]">
                {cert.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#A2A7C8]">
                {cert.issuer}
                {cert.distinction ? (
                  <span style={{ color }} className="ml-2 font-semibold">
                    · {cert.distinction}
                  </span>
                ) : null}
              </p>
            </Tilt3DCard>
          );
        })}
      </div>

      <EditorialRule className="mt-20" />
    </section>
  );
}
