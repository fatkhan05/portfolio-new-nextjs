"use client";

import { useMotionPaused, useSceneReady } from "@/lib/motion-store";
import { cn } from "@/lib/utils";

/** Tells visitors how to play with the particle field. Hidden until it runs, and while paused. */
export default function InteractionHint({ className }: { className?: string }) {
  const ready = useSceneReady();
  const paused = useMotionPaused();

  return (
    <p
      className={cn(
        "text-[11px] tracking-wide transition-opacity duration-700",
        ready && !paused ? "opacity-100" : "opacity-0",
        className
      )}
      style={{ color: "var(--text-secondary)" }}
      aria-hidden={!ready || paused}
    >
      <span className="pointer-coarse:hidden">Move your cursor through the particles. Click empty space to send a pulse.</span>
      <span className="hidden pointer-coarse:inline">Tap empty space to send a pulse through the particles.</span>
    </p>
  );
}
