"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useFinePointer, useMotionPaused } from "@/lib/motion-store";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  /** How far the content follows the cursor, as a share of the cursor offset. */
  strength?: number;
}

/** Pulls its content a little toward the mouse while hovered. Mouse only. */
export default function Magnetic({ children, className, strength = 0.3 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const paused = useMotionPaused();
  const enabled = fine && !paused;

  const onMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!enabled || !el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.transition = "transform 0.15s ease-out";
    el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.6s cubic-bezier(0.22, 1.4, 0.36, 1)";
    el.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("inline-flex will-change-transform", className)}
    >
      {children}
    </span>
  );
}
