import { SITE_CONFIG } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 text-xs text-[#8E8E93] sm:flex-row sm:items-center">
        <span>
          {SITE_CONFIG.name} · {SITE_CONFIG.location}
        </span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
