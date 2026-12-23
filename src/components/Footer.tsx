import { SITE_CONFIG } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(162,167,200,0.12)] px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A2A7C8] sm:flex-row sm:items-center">
        <span className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#9B5CFF]" />
          {SITE_CONFIG.name} · {SITE_CONFIG.location}
        </span>
        <span>
          © {new Date().getFullYear()} · 4DX AI Portfolio
        </span>
      </div>
    </footer>
  );
}
