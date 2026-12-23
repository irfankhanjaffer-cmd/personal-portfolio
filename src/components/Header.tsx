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
        if (el.offsetTop <= probe) {
          current = item.id;
        }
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

  // Lock background scroll & manage focus when full-screen mobile menu opens/closes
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
    window.setTimeout(() => {
      menuButtonRef.current?.focus();
    }, 10);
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
            ? "border-b border-[rgba(17,17,17,0.12)] bg-[#F4F2ED]/95 backdrop-blur-md"
            : "border-b border-[rgba(17,17,17,0.06)] bg-[#F4F2ED]"
        }`}
      >
        <div className="mx-auto grid h-full max-w-7xl grid-cols-12 items-center px-5 sm:px-8 lg:px-12">
          <a
            href="#hero"
            onClick={() => menuOpen && setMenuOpen(false)}
            className="col-span-7 inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#111111] transition-colors hover:text-[#2F4BFF] md:col-span-3"
          >
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#2F4BFF]"
              aria-hidden="true"
            />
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
                      className={`whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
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

          <div className="col-span-5 flex items-center justify-end gap-3 md:col-span-3">
            <Link
              href={SITE_CONFIG.resumePageUrl}
              className="hidden items-center gap-1 whitespace-nowrap border-b border-[#111111] pb-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#111111] transition-colors duration-200 hover:border-[#2F4BFF] hover:text-[#2F4BFF] md:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
              aria-expanded={menuOpen}
              aria-controls="mobile-editorial-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#111111] md:hidden"
            >
              {menuOpen ? (
                <>
                  Close <X className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Menu <Menu className="h-4 w-4" aria-hidden="true" />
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
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[60px] z-40 flex h-[calc(100dvh-60px)] flex-col justify-between overflow-y-auto bg-[#F4F2ED] px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-6 md:hidden"
          >
            <ul className="divide-y divide-[rgba(17,17,17,0.14)] border-y border-[rgba(17,17,17,0.14)]">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.id}>
                  <a
                    ref={idx === 0 ? firstMenuLinkRef : undefined}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[60px] items-baseline justify-between py-4 transition-colors ${
                      activeId === item.id ? "text-[#2F4BFF]" : "text-[#111111]"
                    }`}
                  >
                    <span className="font-serif text-4xl leading-none">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#66645F]">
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
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 bg-[#111111] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F2ED] transition-colors hover:bg-[#2F4BFF]"
              >
                Open Public Resume
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-center font-mono text-[11px] text-[#66645F]">
                {SITE_CONFIG.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
