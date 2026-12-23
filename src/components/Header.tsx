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
        className={`fixed inset-x-0 top-0 z-50 h-[60px] w-full pt-[env(safe-area-inset-top)] transition-colors duration-200 ${
          scrolled || menuOpen
            ? "border-b border-white/[0.08] bg-[#0B0B0D]/85 backdrop-blur-xl"
            : "border-b border-transparent bg-[#0B0B0D]/70 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto grid h-full max-w-6xl grid-cols-12 items-center px-5 sm:px-8">
          <a
            href="#hero"
            onClick={() => menuOpen && setMenuOpen(false)}
            className="col-span-7 inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap md:col-span-3"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F5F5F7] text-[10px] font-bold tracking-tight text-[#0B0B0D]">
              {SITE_CONFIG.monogram}
            </span>
            <span className="text-sm font-medium tracking-[-0.015em] text-[#F5F5F7]">
              {SITE_CONFIG.name}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden justify-center md:col-span-6 md:flex"
          >
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`relative block whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                        isActive
                          ? "text-[#F5F5F7]"
                          : "text-[#8E8E93] hover:text-[#F5F5F7]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="linear-nav-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-md bg-white/[0.08]"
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
              className="hidden items-center gap-1 whitespace-nowrap rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-medium text-[#0B0B0D] transition-colors duration-150 hover:bg-white md:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
              aria-expanded={menuOpen}
              aria-controls="mobile-linear-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#F5F5F7] transition-colors hover:bg-white/[0.06] md:hidden"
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
            id="mobile-linear-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[60px] z-40 flex h-[calc(100dvh-60px)] flex-col justify-between overflow-y-auto bg-[#0B0B0D] px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-6 md:hidden"
          >
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.id}>
                  <a
                    ref={idx === 0 ? firstMenuLinkRef : undefined}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[60px] items-center justify-between py-4 text-2xl font-medium tracking-[-0.02em] transition-colors ${
                      activeId === item.id ? "text-[#2F6BFF]" : "text-[#F5F5F7]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#8E8E93]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-4">
              <Link
                href={SITE_CONFIG.resumePageUrl}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-3 text-sm font-medium text-[#0B0B0D]"
              >
                Open Public Resume
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="break-all text-center font-mono text-xs text-[#8E8E93]">
                {SITE_CONFIG.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
