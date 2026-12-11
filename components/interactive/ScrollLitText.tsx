"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMotionPaused, usePrefersReducedMotion } from "@/lib/motion-store";

// Unlit words still clear 4.5:1 on the page background, so the paragraph reads at any scroll position.
const DIM = "#7B8BA3";
const LIT = "#F1F5F9";

interface ScrollLitTextProps {
  text: string;
  className?: string;
}

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const color = useTransform(progress, range, [DIM, LIT]);
  return <motion.span style={{ color }}>{children}</motion.span>;
}

/**
 * A paragraph whose words light up in reading order as it scrolls through the viewport.
 * The words stay plain text; with reduced motion or paused animations the whole paragraph is lit.
 */
export default function ScrollLitText({ text, className }: ScrollLitTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();
  const paused = useMotionPaused();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");

  if (reduced || paused) {
    return (
      <p ref={ref} className={className} style={{ color: LIT }}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={cn(className)}>
      {words.map((word, i) => (
        <span key={i}>
          <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </Word>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
