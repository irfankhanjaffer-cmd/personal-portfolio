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
      {/* Subtle royal-indigo to teal scroll progress rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#3B5BDB] to-[#0F766E]"
      />

      {/* Soft light pastel ambient background — zero neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F7F8FA]"
      >
        <div className="cyber-grid absolute inset-0" />

        <div className="aurora-a absolute -left-[12%] -top-[16%] h-[54vw] max-h-[600px] w-[54vw] max-w-[600px] rounded-full bg-[radial-gradient(circle,rgba(59,91,219,0.12)_0%,rgba(224,231,255,0.28)_45%,transparent_72%)] blur-2xl" />

        <div className="aurora-b absolute -right-[12%] top-[20%] h-[50vw] max-h-[560px] w-[50vw] max-w-[560px] rounded-full bg-[radial-gradient(circle,rgba(15,118,110,0.10)_0%,rgba(204,251,241,0.25)_48%,transparent_74%)] blur-2xl" />
      </div>
    </>
  );
}
