"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "ik-editorial-intro-seen";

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
      // ignore storage restrictions
    }

    const timer = window.setTimeout(() => setVisible(false), 1350);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    document.documentElement.dataset.skipIntro = "1";
    setVisible(false);
  };

  // Clean dot coordinates forming the "IK" monogram
  const dots: [number, number][] = [
    // I
    [30, 20], [30, 33], [30, 46], [30, 59], [30, 72],
    // K stem
    [48, 20], [48, 33], [48, 46], [48, 59], [48, 72],
    // K upper arm
    [59, 37], [68, 28], [77, 20],
    // K lower arm
    [59, 55], [68, 64], [77, 72],
    // Cobalt editorial signal dots
    [19, 46], [88, 46],
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening monogram loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          onClick={dismiss}
          className="ik-intro-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F4F2ED]"
        >
          <svg
            viewBox="0 0 108 92"
            className="h-24 w-28 overflow-visible sm:h-28 sm:w-32"
            aria-hidden="true"
          >
            {dots.map(([x, y], i) => {
              const angle = (i / dots.length) * Math.PI * 2;
              const scatterX = Math.cos(angle) * (40 + (i % 4) * 14);
              const scatterY = Math.sin(angle) * (34 + (i % 3) * 15);
              const isAccent = i >= dots.length - 2;
              return (
                <motion.circle
                  key={`${x}-${y}-${i}`}
                  cx={x}
                  cy={y}
                  r={isAccent ? 2.8 : 3.1}
                  fill={isAccent ? "#2F4BFF" : "#111111"}
                  initial={{ x: scatterX, y: scatterY, opacity: 0, scale: 0.3 }}
                  animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.02,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              );
            })}
          </svg>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.35 }}
            className="mt-5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#66645F]"
          >
            Irfan Khan J · Portfolio
          </motion.p>

          <button
            type="button"
            onClick={dismiss}
            className="mt-8 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border-b border-[rgba(17,17,17,0.3)] px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#66645F] transition-colors hover:border-[#2F4BFF] hover:text-[#2F4BFF]"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
