import { SITE_CONFIG } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(15,23,42,0.08)] px-5 py-7 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#64748B] sm:flex-row sm:items-center">
        <span>
          {SITE_CONFIG.name} · {SITE_CONFIG.location}
        </span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
