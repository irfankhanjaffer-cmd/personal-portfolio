"use client";

import { motion } from "framer-motion";

export function EditorialRule({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`h-[1px] w-full origin-left bg-gradient-to-r from-[#3B5BDB]/30 via-[#0F766E]/20 to-transparent ${className}`}
    />
  );
}
