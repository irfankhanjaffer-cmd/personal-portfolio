"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/content/site";

export function Header() {
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const updateActive = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y < 180) {
        setActiveId("");
        return;
      }
      const probe = y + window.innerHeight * 0.32;
      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.offsetTop <= probe) current = item.id;
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => {
        firstMenuLinkRef.current?.focus();
      }, 60);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    window.setTimeout(() => menuButtonRef.current?.focus(), 10);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[64px] w-full pt-[env(safe-area-inset-top)] transition-all duration-300 ${
          scrolled || menuOpen
            ? "border-b border-[rgba(0,229,255,0.16)] bg-[#060711]/88 backdrop-blur-xl"
            : "border-b border-[rgba(162,167,200,0.08)] bg-[#060711]/55 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto grid h-full max-w-7xl grid-cols-12 items-center px-5 sm:px-8 lg:px-12">
          <a
            href="#hero"
            onClick={() => menuOpen && setMenuOpen(false)}
            className="col-span-7 inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap md:col-span-3"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00E5FF] via-[#9B5CFF] to-[#FF4D7D] font-display text-xs font-bold text-[#060711] shadow-[0_0_20px_rgba(0,229,255,0.3)]">
              {SITE_CONFIG.monogram}
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-[#F5F6FF]">
              {SITE_CONFIG.name}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden justify-center md:col-span-6 md:flex"
          >
            <ul className="flex items-center gap-1 rounded-full border border-[rgba(162,167,200,0.16)] bg-[#0E1022]/75 p-1 backdrop-blur-md">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`relative block whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                        isActive
                          ? "text-[#060711]"
                          : "text-[#A2A7C8] hover:text-[#F5F6FF]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="header-active-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#9B5CFF]"
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="col-span-5 flex items-center justify-end gap-3 md:col-span-3">
            <Link
              href={SITE_CONFIG.resumePageUrl}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#00E5FF] via-[#9B5CFF] to-[#FF4D7D] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#060711] transition-transform duration-200 hover:scale-[1.03] md:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
              aria-expanded={menuOpen}
              aria-controls="mobile-4dx-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[rgba(162,167,200,0.22)] bg-[#0E1022]/85 text-[#F5F6FF] transition-colors hover:border-[#00E5FF] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-4dx-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[64px] z-40 flex h-[calc(100dvh-64px)] flex-col justify-between overflow-y-auto bg-[#060711]/98 px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-6 backdrop-blur-2xl md:hidden"
          >
            <ul className="space-y-2">
              {NAV_ITEMS.map((item, idx) => {
                const colors = [
                  "#00E5FF",
                  "#9B5CFF",
                  "#10F0A4",
                  "#FF4D7D",
                  "#FFB800",
                ];
                return (
                  <li key={item.id}>
                    <a
                      ref={idx === 0 ? firstMenuLinkRef : undefined}
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className={`glass-panel flex min-h-[60px] items-center justify-between rounded-2xl px-5 py-4 transition-colors ${
                        activeId === item.id
                          ? "border-[#00E5FF]/50"
                          : "border-[rgba(162,167,200,0.14)]"
                      }`}
                    >
                      <span className="font-display text-2xl font-semibold text-[#F5F6FF]">
                        {item.label}
                      </span>
                      <span
                        className="font-mono text-xs"
                        style={{ color: colors[idx % colors.length] }}
                      >
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 space-y-4">
              <Link
                href={SITE_CONFIG.resumePageUrl}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] via-[#9B5CFF] to-[#FF4D7D] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#060711]"
              >
                Open Public Resume
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="break-all text-center font-mono text-[11px] text-[#A2A7C8]">
                {SITE_CONFIG.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
