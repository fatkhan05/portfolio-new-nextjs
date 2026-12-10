"use client";

import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFinePointer, useMotionPaused } from "@/lib/motion-store";
import type { Project } from "@/types";

function GithubIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function getMonogram(title: string): string {
  if (title.includes("Cinema Ticketing") || title.includes("Creator Tracking")) return "CT";
  if (title.includes("Company Profile") || title.includes("Building Brand")) return "CP";
  
  const cleanTitle = title.replace(/—|-/g, " ").trim();
  const words = cleanTitle.split(/\s+/).filter(w => w.length > 0 && !["a", "an", "the", "&"].includes(w.toLowerCase()));
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return title.slice(0, 2).toUpperCase();
}

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  const monogram = getMonogram(project.title);
  const cardRef = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const paused = useMotionPaused();
  const tilt = fine && !paused;

  // Tilt toward the cursor and move the light spot with it (mouse only).
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!tilt || !el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--rx", `${((0.5 - py) * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };

  const onPointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn(
        "project-card group relative flex flex-col rounded-2xl overflow-hidden",
        className
      )}
      style={{
        background: "rgba(14, 20, 36, 0.75)",
        border: "1px solid rgba(148, 163, 184, 0.12)",
      }}
    >
      {tilt && <div className="project-card-glare" aria-hidden="true" />}
      {/* Top Browser Frame Mockup */}
      <div className="relative w-full overflow-hidden bg-[#0A0F1D] flex flex-col border-b border-slate-800/60">
        {/* macOS Control Dots Header */}
        <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#0D1424]/90 border-b border-slate-800/50 z-20">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57] opacity-80 group-hover:opacity-100 transition-opacity" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] opacity-80 group-hover:opacity-100 transition-opacity" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28CA41] opacity-80 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Preview Canvas */}
        <div className="relative w-full aspect-[16/9] overflow-hidden flex items-center justify-center">
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full relative flex items-center justify-center bg-gradient-to-br from-[#10192E] to-[#090D1A] group-hover:from-[#093554] group-hover:to-[#0C1935] transition-all duration-500">
              {/* Tech Grid Background Overlay */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.15) 1px, transparent 1px)`,
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Ambient Glow Center */}
              <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-radial from-cyan-500/20 via-transparent to-transparent blur-xl" />

              {/* Monogram Text */}
              <span className="relative z-10 text-4xl sm:text-5xl font-extrabold font-mono tracking-widest text-slate-500/40 group-hover:text-[#06B6D4] group-hover:drop-shadow-[0_0_24px_rgba(6,182,212,0.85)] transition-all duration-500 select-none">
                {monogram}
              </span>
            </div>
          )}

          {/* Subtle Hover Gradient Overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-t from-cyan-950/30 via-transparent to-transparent" />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 gap-3.5">
        <h3 className="text-base font-semibold leading-snug text-slate-100 group-hover:text-[#06B6D4] transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-xs leading-relaxed text-slate-400 flex-1 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Pill Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block px-3 py-1 rounded-full text-[11px] font-medium tracking-wide bg-slate-800/40 border border-slate-700/50 text-slate-300 group-hover:border-cyan-500/30 group-hover:text-slate-200 transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 pt-3 border-t border-slate-800/70">
          {/* GitHub */}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full border border-slate-700/80 text-slate-300 bg-slate-900/40 hover:border-cyan-500/60 hover:text-cyan-400 hover:bg-cyan-950/30 transition-all duration-300"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <GithubIcon size={13} />
              <span>GitHub</span>
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full border border-slate-800 text-slate-500 bg-slate-900/30 opacity-60 cursor-not-allowed"
              aria-disabled="true"
            >
              <GithubIcon size={13} />
              <span>GitHub</span>
            </span>
          )}

          {/* Live Demo */}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300"
              aria-label={`Live demo for ${project.title}`}
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 opacity-80 cursor-not-allowed"
              aria-disabled="true"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>Live Demo</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
