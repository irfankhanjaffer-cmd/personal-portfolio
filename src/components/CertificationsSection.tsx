import { CERTIFICATIONS } from "@/content/site";
import { EditorialRule } from "./EditorialRule";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <EditorialRule className="mb-14" />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F]">
            05 / Certifications
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-[#111111]">
            Credentials
          </h2>
        </div>

        <ul className="divide-y divide-[rgba(17,17,17,0.14)] border-y border-[rgba(17,17,17,0.14)] lg:col-span-8">
          {CERTIFICATIONS.map((cert) => (
            <li
              key={cert.id}
              className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline"
            >
              <div>
                <h3 className="font-serif text-2xl text-[#111111] sm:text-3xl">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-[#66645F]">
                  {cert.issuer}
                  {cert.distinction ? (
                    <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-[#2F4BFF]">
                      · {cert.distinction}
                    </span>
                  ) : null}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-[#66645F]">
                {cert.date}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
