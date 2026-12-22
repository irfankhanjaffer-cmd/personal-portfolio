"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "ik-portfolio-intro-seen";

export function IntroLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1350);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => setVisible(false);

  // Sample coordinates forming a crisp geometric "IK" monogram
  const dots = [
    // I
    [32, 22], [32, 34], [32, 46], [32, 58], [32, 70],
    // K stem
    [50, 22], [50, 34], [50, 46], [50, 58], [50, 70],
    // K upper arm
    [60, 38], [69, 30], [77, 22],
    // K lower arm
    [60, 54], [69, 62], [77, 70],
    // Signal accent nodes
    [22, 46], [86, 46],
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening monogram intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07070A]"
          onClick={dismiss}
        >
          <svg
            viewBox="0 0 108 92"
            className="h-28 w-32 overflow-visible sm:h-32 sm:w-36"
            aria-hidden="true"
          >
            {dots.map(([x, y], i) => {
              const angle = (i / dots.length) * Math.PI * 2;
              const scatterX = Math.cos(angle) * (42 + (i % 4) * 14);
              const scatterY = Math.sin(angle) * (36 + (i % 3) * 16);
              const isAccent = i >= dots.length - 2;
              return (
                <motion.circle
                  key={`${x}-${y}-${i}`}
                  cx={x}
                  cy={y}
                  r={isAccent ? 2.4 : 3.2}
                  fill={isAccent ? "#FF5C39" : i % 5 === 0 ? "#6EE7F9" : "#F4F1EA"}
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
            transition={{ delay: 0.45, duration: 0.35 }}
            className="mt-4 font-mono text-[11px] uppercase tracking-[0.28em] text-[#A3A1AD]"
          >
            Signal from Noise
          </motion.p>

          <button
            type="button"
            onClick={dismiss}
            className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A3A1AD] underline-offset-4 transition-colors hover:text-[#F4F1EA] hover:underline"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
