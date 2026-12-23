"use client";

import { motion } from "framer-motion";

export function EditorialRule({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`h-[1px] w-full origin-left bg-gradient-to-r from-[#00E5FF]/50 via-[#9B5CFF]/40 to-transparent ${className}`}
    />
  );
}
