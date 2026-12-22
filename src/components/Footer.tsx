import { SITE_CONFIG } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(17,17,17,0.14)] px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#66645F] sm:flex-row sm:items-center">
        <span>
          {SITE_CONFIG.name} · {SITE_CONFIG.location}
        </span>
        <span>
          © {new Date().getFullYear()} · Clean Editorial Edition
        </span>
      </div>
    </footer>
  );
}
