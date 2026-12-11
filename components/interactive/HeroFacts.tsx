"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { homeSphereOnScreen } from "@/lib/scene-layout";
import { useMotionPaused, usePrefersReducedMotion, useSceneReady } from "@/lib/motion-store";

export interface HeroFact {
  id: "now" | "years" | "projects" | "stack";
  label: string;
  value: string;
  detail?: string;
  /** Large figure such as "3+". */
  figure?: boolean;
}

type Side = "left" | "right";

// Where each fact sits around the sphere: the point it marks on the sphere's edge (degrees,
// clockwise from 3 o'clock), and where its leader line ends, in sphere radii from the centre.
// Each angle puts the marked point straight below or above the line's end, so the leader runs
// beside its label instead of through it.
const PLACES: Record<HeroFact["id"], { angle: number; dx: number; dy: number; side: Side }> = {
  stack:    { angle: -90, dx: 0,   dy: -1.12, side: "left" },
  now:      { angle: -73, dx: 0.3, dy: -1.12, side: "right" },
  projects: { angle: 90,  dx: 0,   dy: 1.2,  side: "left" },
  years:    { angle: 73,   dx: 0.3,  dy: 1.2,  side: "right" },
};

// Only screens with room above and below the sphere get the annotated layout.
const WIDE = "(min-width: 1280px) and (min-height: 760px)";
const NAV_CLEARANCE = 84;

type Mode = "pending" | "placed" | "flow";
interface Point { ax: number; ay: number; px: number; py: number; side: Side }

/**
 * The hero's proof points. On wide screens they annotate the particle sphere like callouts on a
 * technical drawing, each with a leader line to the sphere's edge, and fade out as the sphere
 * leaves on scroll. Anywhere they would not fit, the same list is a ruled spec bar under the hero.
 * Rendered as a direct child of the hero container, which must not be transformed.
 */
export default function HeroFacts({ facts }: { facts: HeroFact[] }) {
  const dlRef = useRef<HTMLDListElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [points, setPoints] = useState<Record<string, Point>>({});
  const ready = useSceneReady();
  const reduced = usePrefersReducedMotion();
  const paused = useMotionPaused();
  const { scrollY } = useScroll();
  // The sphere morphs away as soon as the page scrolls, so the callouts go with it.
  const fade = useTransform(scrollY, (v) => Math.max(0, 1 - v / (typeof window === "undefined" ? 300 : window.innerHeight * 0.3)));

  useLayoutEffect(() => {
    const dl = dlRef.current;
    if (!dl) return;
    const mq = window.matchMedia(WIDE);
    const place = () => {
      const parent = dl.offsetParent as HTMLElement | null;
      if (!mq.matches || !parent) {
        setMode("flow");
        return;
      }
      // Page coordinates: the sphere's screen position is where it sits at the top of the page.
      const pr = parent.getBoundingClientRect();
      const ox = pr.left + window.scrollX;
      const oy = pr.top + window.scrollY;
      const s = homeSphereOnScreen(window.innerWidth, window.innerHeight);
      const next: Record<string, Point> = {};
      for (const f of facts) {
        const p = PLACES[f.id];
        const a = (p.angle * Math.PI) / 180;
        next[f.id] = {
          ax: s.x + Math.cos(a) * s.r - ox,
          ay: s.y + Math.sin(a) * s.r - oy,
          px: s.x + p.dx * s.r - ox,
          py: s.y + p.dy * s.r - oy,
          side: p.side,
        };
      }
      setPoints(next);
      setMode("placed");
    };
    place();
    mq.addEventListener("change", place);
    window.addEventListener("resize", place);
    return () => {
      mq.removeEventListener("change", place);
      window.removeEventListener("resize", place);
    };
  }, [facts]);

  // Placed callouts must clear the text column, the navbar and the viewport edges; else fall back.
  useLayoutEffect(() => {
    if (mode !== "placed") return;
    const dl = dlRef.current;
    const column = dl?.parentElement?.querySelector("[data-hero-text]")?.getBoundingClientRect();
    if (!dl || !column) return;
    const sy = window.scrollY;
    const fits = [...dl.querySelectorAll<HTMLElement>(".hero-fact")].every((el) => {
      const r = el.getBoundingClientRect();
      return r.left >= column.right + 16 && r.right <= window.innerWidth - 16
        && r.top + sy >= NAV_CLEARANCE && r.bottom + sy <= window.innerHeight - 8;
    });
    if (!fits) setMode("flow");
  }, [mode, points]);

  // Draw the leader lines once the sphere has faded in, or straight away without motion.
  const drawn = ready || reduced;
  const still = reduced || paused;

  const placed = mode === "placed";

  return (
    <>
      {placed && (
        <motion.svg className="hero-lines" style={{ opacity: fade }} aria-hidden="true">
          {facts.map((f, i) => {
            const p = points[f.id];
            if (!p) return null;
            const tx = p.side === "right" ? p.px + 8 : p.px - 8;
            return (
              <g key={f.id}>
                <motion.path
                  d={`M${p.ax.toFixed(1)},${p.ay.toFixed(1)} L${p.px.toFixed(1)},${p.py.toFixed(1)} L${tx.toFixed(1)},${p.py.toFixed(1)}`}
                  className="hero-line"
                  initial={{ pathLength: still ? 1 : 0 }}
                  animate={{ pathLength: drawn ? 1 : 0 }}
                  transition={{ duration: still ? 0 : 0.9, delay: still ? 0 : 0.35 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.circle
                  cx={p.ax}
                  cy={p.ay}
                  r={3}
                  className="hero-line-dot"
                  initial={{ opacity: still ? 1 : 0 }}
                  animate={{ opacity: drawn ? 1 : 0 }}
                  transition={{ duration: still ? 0 : 0.4, delay: still ? 0 : 0.3 + i * 0.12 }}
                />
              </g>
            );
          })}
        </motion.svg>
      )}

      <motion.dl
        ref={dlRef}
        className="hero-facts"
        data-mode={mode === "pending" ? undefined : mode}
        style={placed ? { opacity: fade } : undefined}
      >
        {facts.map((f) => {
          const p = placed ? points[f.id] : undefined;
          return (
            <div
              key={f.id}
              className="hero-fact"
              data-id={f.id}
              data-side={p?.side}
              style={p ? { left: p.px, top: p.py } : undefined}
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--text-secondary)" }}>
                {f.label}
              </dt>
              <dd className={f.figure ? "hero-fact-figure" : "hero-fact-value"}>{f.value}</dd>
              {f.detail && (
                <dd className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {/* Wrap only between parts, so a company name or a date range stays whole. */}
                  {f.detail.split(" · ").map((part, i) => (
                    <span key={part}>
                      {i > 0 && " · "}
                      <span className="whitespace-nowrap">{part}</span>
                    </span>
                  ))}
                </dd>
              )}
            </div>
          );
        })}
      </motion.dl>
    </>
  );
}
