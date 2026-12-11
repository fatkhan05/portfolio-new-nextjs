"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMotionPaused, usePrefersReducedMotion } from "@/lib/motion-store";
import type { Project } from "@/types";

const LARGE = "(min-width: 1024px)";

function subscribeLarge(cb: () => void) {
  const mq = window.matchMedia(LARGE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True from the lg breakpoint up, where the panels stick and stack. */
function useLarge(): boolean {
  return useSyncExternalStore(subscribeLarge, () => window.matchMedia(LARGE).matches, () => false);
}

function GithubIcon() {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

interface PanelProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
}

function Panel({ project, index, total, progress, stacked }: PanelProps) {
  // Each panel shrinks a little as the ones after it slide over; the last one never shrinks.
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.04]);

  return (
    <li className="lg:sticky" style={{ top: `calc(6.5rem + ${index * 1.25}rem)` }}>
      <motion.article
        className="project-panel group relative grid overflow-hidden rounded-3xl p-5 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:p-10 gap-7"
        style={{ scale: stacked ? scale : 1, transformOrigin: "50% 0%" }}
      >
        {project.image && (
          <div className="project-panel-ambient" aria-hidden="true">
            <Image src={project.image} alt="" fill sizes="96px" className="object-cover" />
          </div>
        )}
        <div className="project-panel-shade" aria-hidden="true" />
        <span className="project-panel-num" aria-hidden="true">{pad(index + 1)}</span>

        <div className="project-frame relative z-10 aspect-[16/10] overflow-hidden rounded-2xl lg:order-2">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 1152px) 620px, (min-width: 1024px) 55vw, 100vw"
              className="project-frame-img object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#0E1424] font-mono text-5xl font-bold text-[#334155]" aria-hidden="true">
              {project.title.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>

        <div className="relative z-10 flex flex-col gap-5 lg:order-1 lg:py-3">
          <p className="font-mono text-xs tracking-[0.18em]">
            <span className="text-[#67E8F9]">{pad(index + 1)}</span>
            <span style={{ color: "var(--text-secondary)" }}> / {pad(total)}</span>
          </p>
          <h3 className="text-balance text-2xl font-semibold leading-[1.15] tracking-tight sm:text-3xl lg:text-[2.5rem]" style={{ color: "var(--text-primary)" }}>
            {project.title}
          </h3>
          <p className="max-w-md text-[0.9375rem] leading-7" style={{ color: "var(--text-secondary)" }}>
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs" style={{ color: "var(--text-secondary)" }} aria-label="Built with">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-auto flex flex-wrap gap-3 pt-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-primary inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold"
                  aria-label={`Live demo for ${project.title} (opens in a new tab)`}
                >
                  Live Demo
                  <ArrowUpRight size={16} aria-hidden="true" className="project-link-icon" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-outline-btn inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold"
                  aria-label={`GitHub repository for ${project.title} (opens in a new tab)`}
                >
                  <GithubIcon />
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </motion.article>
    </li>
  );
}

/**
 * Featured projects as large panels. From lg up each panel sticks below the navbar and the
 * next one slides over it; below lg they are a plain column. The preview opens with a wipe
 * the first time a panel scrolls into view.
 */
export default function ProjectStack({ projects }: { projects: Project[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const large = useLarge();
  const reduced = usePrefersReducedMotion();
  const paused = useMotionPaused();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    // Panels stay fully visible until this runs, so they still read if scripts never load.
    list.setAttribute("data-ready", "true");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "true");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    list.querySelectorAll(".project-panel").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={listRef} className="project-stack flex flex-col gap-6 sm:gap-8 lg:gap-[14vh]">
      {projects.map((project, i) => (
        <Panel
          key={project.id}
          project={project}
          index={i}
          total={projects.length}
          progress={scrollYProgress}
          stacked={large && !reduced && !paused}
        />
      ))}
    </ol>
  );
}
