"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/motion-store";

interface RevealWordsProps {
  text: string;
  /** A word rendered with the accent gradient. Matches the last occurrence. */
  accentWord?: string;
  className?: string;
  /** "mount" plays on page load (hero), "view" plays when scrolled into view. */
  trigger?: "mount" | "view";
  delay?: number;
}

/**
 * Slides each word up from behind a mask. The words stay real text separated by
 * normal spaces, so screen readers, search engines and copy-paste get the plain sentence.
 */
export default function RevealWords({ text, accentWord, className, trigger = "view", delay = 0 }: RevealWordsProps) {
  const reduced = usePrefersReducedMotion();
  const words = text.split(" ");
  const accentIndex = accentWord ? words.lastIndexOf(accentWord) : -1;

  const play = reduced || trigger === "mount"
    ? { initial: "hidden", animate: "shown" }
    : { initial: "hidden", whileInView: "shown", viewport: { once: true, amount: 0.6 } };

  return (
    <motion.span
      className={className}
      {...play}
      variants={{ shown: { transition: { staggerChildren: reduced ? 0 : 0.07, delayChildren: reduced ? 0 : delay } } }}
    >
      {words.map((w, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              className={cn("inline-block", i === accentIndex && "gradient-text")}
              variants={{
                hidden: { y: "110%", rotate: 4 },
                shown: {
                  y: "0%",
                  rotate: 0,
                  transition: reduced ? { duration: 0 } : { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </motion.span>
  );
}
