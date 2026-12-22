"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/content/site";

export function Header() {
  const [activeId, setActiveId] = useState("work");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.3] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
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
      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? "border-b border-[rgba(17,17,17,0.12)] bg-[#F4F2ED]/95 backdrop-blur-sm"
            : "border-b border-transparent bg-[#F4F2ED]"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-12 items-center px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="#hero"
            className="col-span-6 inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#111111] transition-colors hover:text-[#2F4BFF] md:col-span-3"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#2F4BFF]" aria-hidden="true" />
            <span>{SITE_CONFIG.name}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden justify-center md:col-span-6 md:flex"
          >
            <ul className="flex items-center gap-7">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                        isActive
                          ? "text-[#2F4BFF]"
                          : "text-[#66645F] hover:text-[#111111]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="col-span-6 flex items-center justify-end gap-3 md:col-span-3">
            <Link
              href={SITE_CONFIG.resumePageUrl}
              className="hidden items-center gap-1 border-b border-[#111111] pb-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#111111] transition-colors duration-200 hover:border-[#2F4BFF] hover:text-[#2F4BFF] md:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-editorial-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#111111] md:hidden"
            >
              {menuOpen ? (
                <>
                  Close <X className="h-4 w-4" />
                </>
              ) : (
                <>
                  Menu <Menu className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-editorial-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[57px] z-40 border-b border-[rgba(17,17,17,0.14)] bg-[#F4F2ED] px-5 pb-8 pt-6 shadow-sm md:hidden"
          >
            <ul className="divide-y divide-[rgba(17,17,17,0.12)]">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="font-serif text-3xl text-[#111111]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#66645F]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href={SITE_CONFIG.resumePageUrl}
              onClick={() => setMenuOpen(false)}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#111111] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F2ED] transition-colors hover:bg-[#2F4BFF]"
            >
              View Public Resume
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
