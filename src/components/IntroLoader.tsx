"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "ik-linear-intro-seen";

export function IntroLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const alreadySkipped =
      document.documentElement.dataset.skipIntro === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadySkipped) {
      setVisible(false);
      return;
    }

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => setVisible(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    document.documentElement.dataset.skipIntro = "1";
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          onClick={dismiss}
          className="ik-intro-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0D]"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <span className="text-2xl font-semibold tracking-[-0.04em] text-[#F5F5F7]">
              Irfan Khan J
            </span>
            <span className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E8E93]">
              AI / ML · Data Science
            </span>

            {/* Minimal Apple/Linear hairline progress bar */}
            <div className="mt-6 h-[1.5px] w-36 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#F5F5F7]"
              />
            </div>
          </motion.div>

          <button
            type="button"
            onClick={dismiss}
            className="mt-10 inline-flex min-h-[44px] items-center justify-center px-4 text-xs text-[#8E8E93] transition-colors hover:text-[#F5F5F7]"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
