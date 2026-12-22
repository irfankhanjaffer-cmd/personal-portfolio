"use client";

import { motion } from "framer-motion";

export function LineReveal({
  lines,
  className = "",
  as = "h2",
  immediate = false,
  delayStart = 0,
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  immediate?: boolean;
  delayStart?: number;
}) {
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "105%" }}
            {...(immediate
              ? { animate: { y: "0%" } }
              : {
                  whileInView: { y: "0%" },
                  viewport: { once: true, margin: "-60px" },
                })}
            transition={{
              duration: 0.72,
              delay: delayStart + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
