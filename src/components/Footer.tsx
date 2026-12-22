import { SITE_CONFIG } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(244,241,234,0.08)] px-6 py-10 sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF5C39] font-display text-[10px] font-bold text-[#07070A]">
            {SITE_CONFIG.monogram}
          </span>
          <p className="font-mono text-xs text-[#A3A1AD]">
            {SITE_CONFIG.name} · Signal from Noise
          </p>
        </div>
        <p className="font-mono text-[11px] text-[#A3A1AD]/80">
          Built with Next.js, TypeScript, React Three Fiber &amp; Motion · ©{" "}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
