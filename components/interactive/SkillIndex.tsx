"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import TechIcon from "@/components/ui/TechIcon";
import { useFinePointer, useMotionPaused } from "@/lib/motion-store";
import type { SkillCategory } from "@/types";

interface SkillIndexProps {
  categories: SkillCategory[];
}

/**
 * Numbered list of skill categories. Each row draws its divider when it scrolls into view;
 * with a mouse, the hovered row gets a light that follows the cursor and the other rows dim.
 */
export default function SkillIndex({ categories }: SkillIndexProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const fine = useFinePointer();
  const paused = useMotionPaused();
  const track = fine && !paused;

  useEffect(() => {
    const list = listRef.current;
    const rows = list?.querySelectorAll<HTMLElement>(".skill-row");
    if (!list || !rows?.length) return;
    // Rows stay visible until this runs, so the list still reads if scripts never load.
    list.setAttribute("data-ready", "true");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "true");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    rows.forEach((row) => io.observe(row));
    return () => io.disconnect();
  }, []);

  const onMove = (e: PointerEvent<HTMLLIElement>) => {
    if (!track || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
    el.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
  };

  return (
    <ol ref={listRef} className="skill-index" data-track={track ? "true" : undefined}>
      {categories.map((category, i) => (
        <li
          key={category.id}
          className="skill-row relative grid grid-cols-1 gap-6 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-12"
          onPointerMove={onMove}
        >
          <span className="skill-row-rule" aria-hidden="true" />

          <div className="skill-row-head flex items-start gap-5 sm:gap-7">
            <span className="skill-row-num pt-1.5 font-mono text-sm tabular-nums sm:pt-3" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="skill-row-title text-3xl font-semibold tracking-tight sm:text-5xl">
                {category.label}
              </h3>
              {category.subtitle && (
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {category.subtitle}
                </p>
              )}
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-4 min-[360px]:gap-x-6 min-[360px]:pl-11 sm:grid-cols-3 sm:pl-14 lg:grid-cols-2 lg:pl-0 xl:grid-cols-3">
            {category.skills.map((skill, j) => (
              <li
                key={skill.name}
                className="skill-item flex min-w-0 items-center gap-3"
                style={{ "--i": j } as CSSProperties}
              >
                <span className="skill-item-icon flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg" aria-hidden="true">
                  <TechIcon name={skill.name} size={20} />
                </span>
                <span className="truncate text-[0.9375rem] font-medium" style={{ color: "var(--text-primary)" }}>
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
