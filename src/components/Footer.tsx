import { SITE_CONFIG } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(15,23,42,0.08)] px-5 py-4 sm:px-8 sm:py-6">
      <div className="mx-auto flex max-w-6xl flex-row items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#64748B] sm:text-[11px] sm:tracking-[0.12em]">
        <span className="truncate">
          {SITE_CONFIG.name} · Chennai
        </span>
        <span className="shrink-0">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
