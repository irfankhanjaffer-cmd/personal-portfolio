"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function AuroraBackdrop() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Multi-color scroll progress rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#00E5FF] via-[#9B5CFF] to-[#FF4D7D]"
      />

      {/* Ambient animated aurora orbs & cyber grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#060711]"
      >
        <div className="cyber-grid absolute inset-0 opacity-60" />

        <div className="aurora-a absolute -left-[15%] -top-[18%] h-[58vw] max-h-[640px] w-[58vw] max-w-[640px] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.18)_0%,rgba(155,92,255,0.08)_45%,transparent_72%)] blur-2xl" />

        <div className="aurora-b absolute -right-[14%] top-[18%] h-[54vw] max-h-[600px] w-[54vw] max-w-[600px] rounded-full bg-[radial-gradient(circle,rgba(155,92,255,0.22)_0%,rgba(255,77,125,0.1)_48%,transparent_74%)] blur-2xl" />

        <div className="aurora-a absolute bottom-[-16%] left-[24%] h-[48vw] max-h-[540px] w-[48vw] max-w-[540px] rounded-full bg-[radial-gradient(circle,rgba(16,240,164,0.12)_0%,rgba(0,229,255,0.06)_50%,transparent_74%)] blur-2xl" />
      </div>
    </>
  );
}
