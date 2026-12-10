"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { ParticleScene } from "@/lib/particle-scene";
import { isMotionPaused, setMotionPaused, setSceneReady, subscribeMotion, useMotionPaused } from "@/lib/motion-store";
import CursorFollower from "@/components/interactive/CursorFollower";

/**
 * Fixed WebGL particle field behind the page, plus the pause control and cursor ring.
 * three.js is loaded after first paint so it never delays the hero text.
 */
export default function InteractiveLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const paused = useMotionPaused();

  // Also freezes the CSS loops elsewhere on the page (orbit diagram, status dot).
  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", paused);
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let scene: ParticleScene | null = null;
    let cancelled = false;

    const start = async () => {
      const { createParticleScene } = await import("@/lib/particle-scene");
      if (cancelled) return;
      scene = createParticleScene(canvas, {
        paused: isMotionPaused(),
        onReady: () => {
          setReady(true);
          setSceneReady(true);
        },
      });
    };

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => void start(), { timeout: 1500 })
      : window.setTimeout(() => void start(), 300);
    const unsubscribe = subscribeMotion(() => scene?.setPaused(isMotionPaused()));

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number);
      else window.clearTimeout(idle as number);
      unsubscribe();
      scene?.dispose();
      setSceneReady(false);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full transition-opacity duration-1000"
        style={{ opacity: ready ? 1 : 0 }}
      />

      <CursorFollower />

      {ready && (
        <button
          type="button"
          onClick={() => setMotionPaused(!paused)}
          aria-pressed={paused}
          aria-label={paused ? "Play animations" : "Pause animations"}
          className="motion-toggle fixed bottom-4 right-4 z-40 inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 text-xs font-medium sm:px-4"
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          <span className="hidden sm:inline">{paused ? "Play animation" : "Pause animation"}</span>
        </button>
      )}
    </>
  );
}
