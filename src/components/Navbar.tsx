"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/content/site";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto glass-dock flex w-full max-w-4xl items-center justify-between rounded-full px-3 py-2 transition-all duration-300 sm:px-4 ${
            scrolled ? "border-[rgba(244,241,234,0.18)]" : ""
          }`}
        >
          <a
            href="#hero"
            aria-label="Irfan Khan J — Back to top"
            className="flex items-center gap-2.5 rounded-full px-2 py-1 transition-colors hover:text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5C39] font-display text-xs font-bold tracking-tight text-[#07070A]">
              {SITE_CONFIG.monogram}
            </span>
            <span className="hidden font-display text-sm font-medium tracking-tight text-[#F4F1EA] sm:inline">
              Irfan Khan J
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "text-[#F4F1EA]"
                        : "text-[#A3A1AD] hover:text-[#F4F1EA]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[rgba(244,241,234,0.1)]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href={SITE_CONFIG.resumePageUrl}
              className="inline-flex items-center gap-1 rounded-full bg-[#F4F1EA] px-3.5 py-1.5 text-xs font-semibold text-[#07070A] transition-colors duration-200 hover:bg-[#FF5C39] hover:text-[#07070A]"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,241,234,0.15)] text-[#F4F1EA] transition-colors hover:border-[#FF5C39] md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-50 rounded-2xl border border-[rgba(244,241,234,0.14)] bg-[#111119]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col divide-y divide-[rgba(244,241,234,0.08)]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between py-3.5 font-display text-lg ${
                      activeId === item.id ? "text-[#FF5C39]" : "text-[#F4F1EA]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#A3A1AD]">
                      {item.id}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-2">
              <Link
                href={SITE_CONFIG.resumePageUrl}
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5C39] px-4 py-2.5 text-sm font-semibold text-[#07070A]"
              >
                Open Public Resume
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
