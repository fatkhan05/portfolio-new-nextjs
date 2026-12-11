"use client";

import { useSyncExternalStore } from "react";

/**
 * Shared "motion paused" flag for the decorative animations (particle field,
 * cursor follower, tilt). It starts paused when the OS asks for reduced motion,
 * and the visitor can flip it with the pause button.
 */
type Listener = () => void;

let paused: boolean | null = null;
const listeners = new Set<Listener>();

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function read(): boolean {
  if (paused === null) paused = prefersReducedMotion();
  return paused;
}

export function isMotionPaused(): boolean {
  return read();
}

export function setMotionPaused(value: boolean): void {
  paused = value;
  listeners.forEach((l) => l());
}

export function subscribeMotion(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useMotionPaused(): boolean {
  return useSyncExternalStore(subscribeMotion, read, () => false);
}

/** Sends a pulse through the particle field from a point on screen (client coordinates). */
export function pulseParticles(x: number, y: number): void {
  window.dispatchEvent(new CustomEvent("particles:pulse", { detail: { x, y } }));
}

let sceneReady = false;
const readyListeners = new Set<Listener>();

export function setSceneReady(value: boolean): void {
  sceneReady = value;
  readyListeners.forEach((l) => l());
}

/** True once the WebGL particle field has drawn its first frame. */
export function useSceneReady(): boolean {
  return useSyncExternalStore(
    (cb) => {
      readyListeners.add(cb);
      return () => readyListeners.delete(cb);
    },
    () => sceneReady,
    () => false
  );
}

/**
 * The OS reduced-motion setting. Reports false on the server and during hydration,
 * so server and client markup always match; the real value applies right after.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

/** True on devices with a precise pointer that can hover (mouse, trackpad). */
export function useFinePointer(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false
  );
}
