"use client";

import { useEffect, useId, useRef, type PointerEvent, type SVGProps } from "react";
import { useFinePointer, useMotionPaused } from "@/lib/motion-store";

const W = 1000;
const H = 96;

/**
 * The name set across the full footer width as an outline. With a mouse, a gradient fill shows
 * through a soft spotlight that trails the cursor; on touch or with paused animations the fill
 * sits evenly at low strength instead. Decorative: the name is already text in the footer.
 */
export default function FooterWordmark() {
  const id = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<SVGRadialGradientElement>(null);
  const target = useRef({ x: W / 2, y: H / 2 });
  const fine = useFinePointer();
  const paused = useMotionPaused();
  const track = fine && !paused;

  // Rise into place the first time the footer scrolls into view.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    el.setAttribute("data-ready", "true");
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.setAttribute("data-shown", "true");
      io.disconnect();
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Ease the spotlight toward the cursor.
  useEffect(() => {
    if (!track) return;
    const spot = spotRef.current;
    if (!spot) return;
    const pos = { ...target.current };
    let raf = 0;
    const step = () => {
      pos.x += (target.current.x - pos.x) * 0.14;
      pos.y += (target.current.y - pos.y) * 0.14;
      spot.setAttribute("cx", pos.x.toFixed(1));
      spot.setAttribute("cy", pos.y.toFixed(1));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [track]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    target.current = { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };

  const text = (props: SVGProps<SVGTextElement>) => (
    <text x="0" y="89" textLength={W} lengthAdjust="spacingAndGlyphs" {...props}>
      FATKHAN AKBAR
    </text>
  );

  return (
    <div
      ref={wrapRef}
      className="footer-wordmark"
      data-track={track ? "true" : undefined}
      onPointerMove={track ? onMove : undefined}
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#06B6D4" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>
          <radialGradient ref={spotRef} id={`${id}-spot`} gradientUnits="userSpaceOnUse" cx={W / 2} cy={H / 2} r="230">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="-50" y="-50" width={W + 100} height={H + 100}>
            <rect x="-50" y="-50" width={W + 100} height={H + 100} fill={`url(#${id}-spot)`} />
          </mask>
        </defs>
        {text({ className: "footer-wordmark-text footer-wordmark-outline" })}
        {text({
          className: "footer-wordmark-text footer-wordmark-fill",
          fill: `url(#${id}-fill)`,
          mask: track ? `url(#${id}-mask)` : undefined,
        })}
      </svg>
    </div>
  );
}
