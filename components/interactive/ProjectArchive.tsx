"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useFinePointer, useMotionPaused } from "@/lib/motion-store";
import type { Project } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Compact list for projects that are not featured. With a mouse, the hovered row's preview
 * floats beside the cursor; on touch screens each row carries a small thumbnail instead.
 */
export default function ProjectArchive({ projects, startIndex }: { projects: Project[]; startIndex: number }) {
  const fine = useFinePointer();
  const paused = useMotionPaused();
  const floating = fine && !paused;
  const [active, setActive] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });

  // Ease the preview toward the cursor so it trails slightly behind it.
  useEffect(() => {
    if (!floating || active === null) return;
    const el = previewRef.current;
    if (!el) return;
    const pos = { ...target.current };
    let raf = 0;
    const step = () => {
      pos.x += (target.current.x - pos.x) * 0.18;
      pos.y += (target.current.y - pos.y) * 0.18;
      el.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [floating, active]);

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    // Centred above the cursor so the preview never covers the row being read.
    target.current = { x: e.clientX - 160, y: e.clientY - 236 };
  };

  return (
    <div className="flex flex-col gap-5">
      <h3 className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: "var(--text-secondary)" }}>
        More projects
      </h3>
      <ul className="project-archive border-t" style={{ borderColor: "var(--border)" }} onPointerLeave={() => setActive(null)}>
        {projects.map((project, i) => {
          const href = project.liveUrl ?? project.githubUrl;
          const row = (
            <>
              <span className="hidden font-mono text-sm tabular-nums pointer-fine:block" style={{ color: "var(--text-secondary)" }} aria-hidden="true">
                {pad(startIndex + i + 1)}
              </span>
              {project.image ? (
                <span className="relative block aspect-[16/10] w-16 overflow-hidden rounded-md pointer-fine:hidden" aria-hidden="true">
                  <Image src={project.image} alt="" fill sizes="64px" className="object-cover object-top" />
                </span>
              ) : (
                <span className="pointer-fine:hidden" aria-hidden="true" />
              )}
              <span className="project-archive-title min-w-0 text-lg font-medium tracking-tight sm:text-2xl" style={{ color: "var(--text-primary)" }}>
                {project.title}
              </span>
              <span className="hidden min-w-0 truncate text-right font-mono text-xs md:block" style={{ color: "var(--text-secondary)" }}>
                {project.tags.join("  ·  ")}
              </span>
              {href ? (
                <ArrowUpRight size={18} aria-hidden="true" className="project-archive-icon" />
              ) : (
                <span aria-hidden="true" />
              )}
            </>
          );
          const rowClass = "project-archive-row grid min-h-16 grid-cols-[4rem_minmax(0,1fr)_1.25rem] items-center gap-4 py-4 pointer-fine:grid-cols-[2.5rem_minmax(0,1fr)_1.25rem] md:grid-cols-[4rem_minmax(0,1.3fr)_minmax(0,1fr)_1.25rem] md:pointer-fine:grid-cols-[2.5rem_minmax(0,1.3fr)_minmax(0,1fr)_1.25rem]";
          return (
            <li
              key={project.id}
              className="border-b"
              style={{ borderColor: "var(--border)" }}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                onMove(e);
                setActive(project.image ? project.id : null);
              }}
              onPointerMove={onMove}
            >
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                  {row}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <div className={rowClass}>{row}</div>
              )}
            </li>
          );
        })}
      </ul>

      {floating && (
        <div
          ref={previewRef}
          className="project-archive-preview"
          data-visible={active !== null ? "true" : undefined}
          aria-hidden="true"
        >
          {projects.map((project) =>
            project.image ? (
              <Image
                key={project.id}
                src={project.image}
                alt=""
                fill
                sizes="320px"
                className="object-cover object-top"
                style={{ opacity: active === project.id ? 1 : 0 }}
              />
            ) : null,
          )}
        </div>
      )}
    </div>
  );
}
