"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "ik-4dx-intro-seen";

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

    const timer = window.setTimeout(() => setVisible(false), 1300);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    document.documentElement.dataset.skipIntro = "1";
    setVisible(false);
  };

  const dots: { x: number; y: number; color: string }[] = [
    // I
    { x: 30, y: 20, color: "#00E5FF" },
    { x: 30, y: 33, color: "#00E5FF" },
    { x: 30, y: 46, color: "#F5F6FF" },
    { x: 30, y: 59, color: "#9B5CFF" },
    { x: 30, y: 72, color: "#9B5CFF" },
    // K stem
    { x: 48, y: 20, color: "#9B5CFF" },
    { x: 48, y: 33, color: "#9B5CFF" },
    { x: 48, y: 46, color: "#F5F6FF" },
    { x: 48, y: 59, color: "#FF4D7D" },
    { x: 48, y: 72, color: "#FF4D7D" },
    // K upper arm
    { x: 59, y: 37, color: "#00E5FF" },
    { x: 68, y: 28, color: "#10F0A4" },
    { x: 77, y: 20, color: "#10F0A4" },
    // K lower arm
    { x: 59, y: 55, color: "#FF4D7D" },
    { x: 68, y: 64, color: "#FFB800" },
    { x: 77, y: 72, color: "#FF4D7D" },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening AI monogram intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          onClick={dismiss}
          className="ik-intro-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060711]"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1.15, opacity: 0.65 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.28),rgba(155,92,255,0.16)_45%,transparent_72%)] blur-xl"
            />
            <svg
              viewBox="0 0 108 92"
              className="relative h-24 w-28 overflow-visible sm:h-28 sm:w-32"
              aria-hidden="true"
            >
              {dots.map((d, i) => {
                const angle = (i / dots.length) * Math.PI * 2;
                const sx = Math.cos(angle) * (42 + (i % 4) * 12);
                const sy = Math.sin(angle) * (34 + (i % 3) * 12);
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
                      duration: 0.6,
                      delay: i * 0.02,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                );
              })}
            </svg>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.3 }}
            className="text-aurora mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.26em]"
          >
            Irfan Khan J · AI / Data
          </motion.p>

          <button
            type="button"
            onClick={dismiss}
            className="mt-8 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[rgba(162,167,200,0.28)] px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A2A7C8] transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
