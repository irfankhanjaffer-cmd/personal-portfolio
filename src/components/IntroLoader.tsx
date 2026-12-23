"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "ik-light-intro-seen";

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
      // ignore
    }

    const timer = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    document.documentElement.dataset.skipIntro = "1";
    setVisible(false);
  };

  const dots: { x: number; y: number; color: string }[] = [
    { x: 30, y: 20, color: "#0F172A" },
    { x: 30, y: 33, color: "#0F172A" },
    { x: 30, y: 46, color: "#3B5BDB" },
    { x: 30, y: 59, color: "#0F172A" },
    { x: 30, y: 72, color: "#0F172A" },
    { x: 48, y: 20, color: "#0F172A" },
    { x: 48, y: 33, color: "#0F172A" },
    { x: 48, y: 46, color: "#0F766E" },
    { x: 48, y: 59, color: "#0F172A" },
    { x: 48, y: 72, color: "#0F172A" },
    { x: 59, y: 37, color: "#3B5BDB" },
    { x: 68, y: 28, color: "#3B5BDB" },
    { x: 77, y: 20, color: "#0F172A" },
    { x: 59, y: 55, color: "#0F766E" },
    { x: 68, y: 64, color: "#0F766E" },
    { x: 77, y: 72, color: "#0F172A" },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening monogram intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: "easeOut" } }}
          onClick={dismiss}
          className="ik-intro-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F8FA]"
        >
          <svg
            viewBox="0 0 108 92"
            className="h-24 w-28 overflow-visible sm:h-28 sm:w-32"
            aria-hidden="true"
          >
            {dots.map((d, i) => {
              const angle = (i / dots.length) * Math.PI * 2;
              const sx = Math.cos(angle) * (40 + (i % 4) * 12);
              const sy = Math.sin(angle) * (32 + (i % 3) * 12);
              return (
                <motion.circle
                  key={`${d.x}-${d.y}`}
                  cx={d.x}
                  cy={d.y}
                  r={3.2}
                  fill={d.color}
                  initial={{ x: sx, y: sy, opacity: 0, scale: 0.3 }}
                  animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.018,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              );
            })}
          </svg>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.3 }}
            className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#475569]"
          >
            Irfan Khan J
          </motion.p>

          <button
            type="button"
            onClick={dismiss}
            className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[rgba(15,23,42,0.14)] px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#475569] transition-colors hover:border-[#3B5BDB] hover:text-[#3B5BDB]"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
