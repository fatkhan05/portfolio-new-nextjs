"use client";

import { useEffect, useRef } from "react";
import { useFinePointer, useMotionPaused } from "@/lib/motion-store";

const INTERACTIVE = "a, button, input, textarea, select, label, [role='button'], [data-cursor]";

/**
 * A ring that trails the mouse and grows over clickable elements.
 * Decorative only: the native cursor stays visible, and touch devices never mount it.
 */
export default function CursorFollower() {
  const fine = useFinePointer();
  const paused = useMotionPaused();
  const ringRef = useRef<HTMLDivElement>(null);
  const enabled = fine && !paused;

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let scale = 1;
    let targetScale = 1;
    let pressed = false;
    let visible = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        pos.x = target.x;
        pos.y = target.y;
        visible = true;
        ring.style.opacity = "1";
      }
      const over = (e.target as Element | null)?.closest(INTERACTIVE);
      targetScale = over ? 1.8 : 1;
      ring.dataset.active = over ? "true" : "false";
    };
    const onLeave = () => {
      visible = false;
      ring.style.opacity = "0";
    };
    const onDown = () => { pressed = true; };
    const onUp = () => { pressed = false; };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      scale += (targetScale * (pressed ? 0.75 : 1) - scale) * 0.18;
      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <div ref={ringRef} className="cursor-ring" aria-hidden="true" />;
}
