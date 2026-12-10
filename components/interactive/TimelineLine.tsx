"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/motion-store";

/** The vertical timeline line, drawn top to bottom when it scrolls into view. */
export default function TimelineLine() {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      className="w-px flex-1 mt-2 timeline-line origin-top"
      style={{ minHeight: "2rem" }}
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reduced ? { duration: 0 } : { duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    />
  );
}
