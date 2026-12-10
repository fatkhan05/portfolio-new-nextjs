"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface BadgeData {
  label: string;
  angle: number; // Initial starting angle in degrees
  ring: "outer" | "mid";
  speed: number; // Animation duration in seconds
  direction?: "cw" | "ccw";
  color: string;
  borderColor: string;
  glowColor: string;
}

const orbitBadges: BadgeData[] = [
  // Outer Ring (Solid)
  {
    label: "React",
    angle: 270, // Top
    ring: "outer",
    speed: 24,
    direction: "cw",
    color: "#06B6D4",
    borderColor: "rgba(6,182,212,0.50)",
    glowColor: "rgba(6,182,212,0.35)",
  },
  {
    label: "Next.js",
    angle: 45, // Bottom Right
    ring: "outer",
    speed: 24,
    direction: "cw",
    color: "#F1F5F9",
    borderColor: "rgba(241,245,249,0.40)",
    glowColor: "rgba(241,245,249,0.25)",
  },
  // Middle Ring (Dashed)
  {
    label: "TypeScript",
    angle: 180, // Left
    ring: "mid",
    speed: 18,
    direction: "ccw",
    color: "#60A5FA",
    borderColor: "rgba(96,165,250,0.50)",
    glowColor: "rgba(96,165,250,0.35)",
  },
  {
    label: "Laravel",
    angle: 0, // Right
    ring: "mid",
    speed: 18,
    direction: "ccw",
    color: "#F87171",
    borderColor: "rgba(248,113,113,0.50)",
    glowColor: "rgba(248,113,113,0.35)",
  },
  {
    label: "Node.js",
    angle: 135, // Bottom Left
    ring: "mid",
    speed: 18,
    direction: "ccw",
    color: "#4ADE80",
    borderColor: "rgba(74,222,128,0.50)",
    glowColor: "rgba(74,222,128,0.35)",
  },
];

function OrbitBadge({ badge }: { badge: BadgeData }) {
  const [isHovered, setIsHovered] = useState(false);
  const radiusVar = badge.ring === "outer" ? "var(--r-outer)" : "var(--r-mid)";
  const isCcw = badge.direction === "ccw";

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10"
      style={{
        width: 0,
        height: 0,
        animation: `${isCcw ? "orbit-ccw" : "orbit-cw"} ${badge.speed}s linear infinite`,
        animationPlayState: isHovered ? "paused" : "running",
      }}
    >
      <div
        style={{
          transform: `rotate(${badge.angle}deg) translateX(${radiusVar})`,
        }}
      >
        <div
          style={{
            animation: `${isCcw ? "orbit-cw" : "orbit-ccw"} ${badge.speed}s linear infinite`,
            animationPlayState: isHovered ? "paused" : "running",
          }}
        >
          {/* Outer container rotates back to neutral angle */}
          <div style={{ transform: `rotate(${-badge.angle}deg)` }}>
            {/* Centering wrapper so the center of the pill is exactly on the orbit line */}
            <div className="relative -translate-x-1/2 -translate-y-1/2 max-sm:w-max">
              <motion.div
                className="pointer-events-auto cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full whitespace-nowrap select-none text-xs font-semibold tracking-wide"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                style={{
                  background: "rgba(11, 17, 32, 0.92)",
                  border: `1px solid ${badge.borderColor}`,
                  color: badge.color,
                  boxShadow: isHovered
                    ? `0 0 22px ${badge.glowColor}, 0 0 12px ${badge.color}, 0 4px 12px rgba(0,0,0,0.6)`
                    : `0 0 14px ${badge.glowColor}, 0 2px 8px rgba(0,0,0,0.5)`,
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                }}
              >
                {/* Glowing bullet indicator */}
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{
                    backgroundColor: badge.color,
                    boxShadow: `0 0 6px ${badge.color}`,
                  }}
                />
                <span>{badge.label}</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrbitDiagram() {
  return (
    <div
      className="relative w-52 h-52 sm:w-80 sm:h-80 mx-auto select-none [--r-outer:104px] sm:[--r-outer:160px] [--r-mid:77px] sm:[--r-mid:118px]"
      aria-label="Orbit diagram of my core stack: React, Next.js, TypeScript, Laravel, and Node.js"
    >
      {/* Outer ring (Solid) */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{ border: "1.5px solid rgba(6,182,212,0.25)" }}
      />

      {/* Middle ring (Dashed) */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          inset: "13%",
          border: "1px dashed rgba(59,130,246,0.30)",
        }}
      />

      {/* Inner decorative ring */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          inset: "27%",
          border: "1px solid rgba(6,182,212,0.35)",
        }}
      />

      {/* Orbiting badges */}
      {orbitBadges.map((badge) => (
        <OrbitBadge key={badge.label} badge={badge} />
      ))}

      {/* Center static glowing icon */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        <motion.div
          className="w-16 h-16 rounded-xl flex items-center justify-center text-xl font-bold font-mono pointer-events-auto cursor-default"
          style={{
            background: "var(--bg-card-elevated)",
            border: "1px solid rgba(6,182,212,0.45)",
            color: "#06B6D4",
          }}
          animate={{
            scale: [1, 1.05, 1],
            boxShadow: [
              "0 0 24px rgba(6,182,212,0.20)",
              "0 0 38px rgba(6,182,212,0.45)",
              "0 0 24px rgba(6,182,212,0.20)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {"</>"}
        </motion.div>
      </div>

      {/* Radial glow background */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(6,182,212,0.08) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
