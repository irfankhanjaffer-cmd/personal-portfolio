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
      const t = window.setTimeout(() => firstMenuLinkRef.current?.focus(), 60);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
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
        className={`fixed inset-x-0 top-0 z-50 h-[62px] w-full pt-[env(safe-area-inset-top)] transition-all duration-200 ${
          scrolled || menuOpen
            ? "border-b border-[rgba(15,23,42,0.08)] bg-[#F7F8FA]/92 backdrop-blur-xl"
            : "border-b border-transparent bg-[#F7F8FA]/75 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto grid h-full max-w-6xl grid-cols-12 items-center px-5 sm:px-8">
          <a
            href="#hero"
            onClick={() => menuOpen && setMenuOpen(false)}
            className="col-span-7 inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap md:col-span-3"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] font-display text-xs font-bold text-white">
              {SITE_CONFIG.monogram}
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-[#0F172A]">
              {SITE_CONFIG.name}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden justify-center md:col-span-6 md:flex">
            <ul className="flex items-center gap-1 rounded-full border border-[rgba(15,23,42,0.08)] bg-white/80 p-1 shadow-sm">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`relative block whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                        isActive ? "text-white" : "text-[#475569] hover:text-[#0F172A]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="light-nav-pill"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-[#3B5BDB]"
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="col-span-5 flex items-center justify-end gap-2 md:col-span-3">
            <Link
              href={SITE_CONFIG.resumePageUrl}
              className="hidden items-center gap-1 whitespace-nowrap rounded-full bg-[#0F172A] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#3B5BDB] md:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
              aria-expanded={menuOpen}
              aria-controls="mobile-light-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[rgba(15,23,42,0.12)] bg-white text-[#0F172A] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-light-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[62px] z-40 flex h-[calc(100dvh-62px)] flex-col justify-between overflow-y-auto bg-[#F7F8FA] px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-6 md:hidden"
          >
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.id}>
                  <a
                    ref={idx === 0 ? firstMenuLinkRef : undefined}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`glass-panel flex min-h-[58px] items-center justify-between rounded-2xl px-5 py-3.5 ${
                      activeId === item.id ? "border-[#3B5BDB]" : ""
                    }`}
                  >
                    <span className="font-display text-2xl font-semibold text-[#0F172A]">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#3B5BDB]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3">
              <Link
                href={SITE_CONFIG.resumePageUrl}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#3B5BDB] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white"
              >
                Open Public Resume
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="break-all text-center font-mono text-xs text-[#475569]">
                {SITE_CONFIG.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
