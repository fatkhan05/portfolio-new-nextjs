"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { useMotionPaused, usePrefersReducedMotion } from "@/lib/motion-store";
import type { ExperienceItem } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");
const startYear = (period: string) => period.match(/\d{4}/)?.[0] ?? "";

/**
 * Career timeline. The rail fills as the list scrolls past, and the marker of the role being read
 * lights up. From lg up a sticky column repeats that role's start year in large type; it is
 * decorative, since every entry carries its own period.
 */
export default function ExperienceTimeline({ items }: { items: ExperienceItem[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();
  const paused = useMotionPaused();
  const still = reduced || paused;
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.6", "end 0.6"] });

  // The role crossing the middle of the viewport is the one being read.
  useEffect(() => {
    const entries = listRef.current?.querySelectorAll<HTMLElement>("[data-index]");
    if (!entries?.length) return;
    const io = new IntersectionObserver(
      (records) => {
        for (const r of records) {
          if (r.isIntersecting) setActive(Number((r.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    entries.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = items[active] ?? items[0];

  return (
    <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.75fr_1.25fr]">
      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-32 flex flex-col gap-5">
          <p className="font-mono text-xs tracking-[0.18em]">
            <span className="text-[#67E8F9]">{pad(active + 1)}</span>
            <span style={{ color: "var(--text-secondary)" }}> / {pad(items.length)}</span>
          </p>
          <div className="relative h-[8.5rem] overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={current.id}
                className="exp-year absolute left-0 top-0 block text-[8.5rem] font-bold leading-none tracking-[-0.05em] tabular-nums"
                initial={still ? false : { y: "100%" }}
                animate={{ y: 0 }}
                exit={still ? { opacity: 0 } : { y: "-100%" }}
                transition={still ? { duration: 0 } : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {startYear(current.period)}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>{current.company}</p>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{current.period}</p>
          </div>
        </div>
      </div>

      <ol ref={listRef} className="relative pl-9 sm:pl-12">
        <span className="exp-rail" aria-hidden="true" />
        <motion.span className="exp-rail exp-rail-fill" style={{ scaleY: still ? 1 : scrollYProgress }} aria-hidden="true" />

        {items.map((item, i) => (
          <li key={item.id} data-index={i} className="relative pb-16 last:pb-0">
            <span className="exp-marker" data-on={i <= active ? "true" : undefined} aria-hidden="true" />

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <p className="font-mono text-xs tracking-[0.12em]" style={{ color: "var(--text-secondary)" }}>
                  <span className="uppercase text-[#67E8F9]">{item.company}</span>
                  <span aria-hidden="true">{"  ·  "}</span>
                  <span>{item.period}</span>
                  {item.location && <span>{`  ·  ${item.location}`}</span>}
                </p>
                <h3 className="text-2xl font-semibold leading-[1.15] tracking-tight sm:text-3xl lg:text-4xl" style={{ color: "var(--text-primary)" }}>
                  {item.position}
                </h3>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs" style={{ color: "var(--text-secondary)" }} aria-label="Tools">
                  {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>

              <ul className="border-t" style={{ borderColor: "var(--border)" }}>
                {item.responsibilities.map((resp) => (
                  <li
                    key={resp}
                    className="border-b py-3.5 text-[0.9375rem] leading-relaxed"
                    style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
                  >
                    {resp}
                  </li>
                ))}
              </ul>

              {item.achievement && (
                <div className="exp-goal flex flex-col gap-2 rounded-2xl p-5 sm:p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#67E8F9]">Goal</p>
                  <p className="text-[0.9375rem] leading-7" style={{ color: "var(--text-primary)" }}>
                    {item.achievement}
                  </p>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
