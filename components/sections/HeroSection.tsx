"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import SocialLinks from "@/components/ui/SocialLinks";
import BlinkingCursor from "@/components/ui/BlinkingCursor";
import { TextScanner } from "@/components/ui/animated-text-10";
import { socialLinks } from "@/data/social-links";

const colorMap: Record<string, string> = {
  cyan: "#06B6D4",
  blue: "#60A5FA",
  purple: "#C084FC",
  green: "#4ADE80",
  muted: "#64748B",
  white: "#F1F5F9",
  orange: "#FB923C",
  yellow: "#FACC15",
};

interface HeroCodeLine {
  indent?: number;
  hasCursor?: boolean;
  tokens: { text: string; color: string }[];
}

const heroCodeLines: HeroCodeLine[] = [
  { tokens: [{ text: "const ", color: "purple" }, { text: "developer", color: "cyan" }, { text: " = {", color: "white" }] },
  { indent: 1, tokens: [{ text: "name", color: "blue" }, { text: ": ", color: "white" }, { text: '"Fatkhan Akbar"', color: "green" }, { text: ",", color: "white" }] },
  { indent: 1, tokens: [{ text: "role", color: "blue" }, { text: ": ", color: "white" }, { text: '"Software Engineer"', color: "green" }, { text: ",", color: "white" }] },
  { indent: 1, tokens: [{ text: "experience", color: "blue" }, { text: ": ", color: "white" }, { text: '"3+ years"', color: "yellow" }, { text: ",", color: "white" }] },
  { indent: 1, tokens: [{ text: "skills", color: "blue" }, { text: ": [", color: "white" }] },
  { indent: 2, tokens: [{ text: '"Next.js"', color: "green" }, { text: ", ", color: "white" }, { text: '"Laravel"', color: "green" }, { text: ",", color: "white" }] },
  { indent: 2, tokens: [{ text: '"TypeScript"', color: "green" }, { text: ", ", color: "white" }, { text: '"REST API"', color: "green" }, { text: ",", color: "white" }] },
  { indent: 1, tokens: [{ text: "],", color: "white" }] },
  { indent: 1, tokens: [{ text: "available", color: "blue" }, { text: ": ", color: "white" }, { text: "true", color: "orange" }, { text: ",", color: "white" }] },
  { tokens: [{ text: "};", color: "white" }] },
  { tokens: [{ text: "", color: "white" }] },
  { tokens: [{ text: "learning_every_day", color: "cyan" }, { text: "()", color: "white" }], hasCursor: true },
];

// ─── Staggered Entrance Variants ──────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: 35, y: 0 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function HeroSection() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20 px-4">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-60 -left-60 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 65%)" }}
        />
        <div
          className="absolute top-1/4 -right-60 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.10) 0%, transparent 65%)" }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 65%)" }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Left column ──────────────────────────────────────── */}
          <div className="flex flex-col gap-7">

            {/* 1. Availability badge */}
            <motion.div variants={itemVariants} className="self-start">
              <div
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase"
                style={{
                  background: "rgba(6,182,212,0.10)",
                  border: "1px solid rgba(6,182,212,0.40)",
                  color: "#06B6D4",
                  boxShadow: "0 0 18px rgba(6,182,212,0.18)",
                }}
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ background: "#22D3EE" }}
                  />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#06B6D4]" />
                </span>
                Available for New Opportunities
              </div>
            </motion.div>

            {/* 2. Heading */}
            <motion.div variants={itemVariants} className="flex flex-col gap-1">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-tight" style={{ color: "var(--text-primary)" }}>
                Hi, I&apos;m Fatkhan Akbar
              </h1>
              {/* Animated scanner effect on the job title */}
              <TextScanner
                text="Software Engineer"
                inkColor="#06B6D4"
                accentColor="#22D3EE"
                duration={3}
                className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-tight"
              />
            </motion.div>

            {/* 3. Description */}
            <motion.div variants={itemVariants}>
              <p className="text-[0.9375rem] leading-7 max-w-lg" style={{ color: "var(--text-secondary)" }}>
                Software Engineer with 3+ years of experience building web applications, scalable
                systems, and digital products. Currently developing AI automation and business
                process integration solutions.
              </p>
            </motion.div>

            {/* 4. CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              {/* Download CV — gradient pill */}
              <a
                href="https://docs.google.com/document/d/1YgyiCLXqUeX-twrZF0PRsZxu3qTTPvNJ/edit?rtpof=true&sd=true"
                download
                className="btn-gradient btn-shine inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
                aria-label="Download Fatkhan Akbar's CV (PDF)"
                target="_blank"
              >
                <Download size={15} aria-hidden="true" />
                Download CV
              </a>

              {/* Contact Me — outline pill */}
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ease-in-out active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
                style={{
                  background: "transparent",
                  border: "1px solid rgba(6,182,212,0.45)",
                  color: "var(--text-primary)",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(6,182,212,0.12)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(6,182,212,0.7)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#06B6D4";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 20px rgba(6,182,212,0.2)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(6,182,212,0.45)";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--text-primary)";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
                }}
              >
                Contact Me
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </motion.div>

            {/* 5. Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>Find me on:</span>
              <SocialLinks links={socialLinks} />
            </motion.div>
          </div>

          {/* ── Right column — Code Editor ──────────────────────── */}
          <motion.div variants={cardVariants} className="flex justify-center lg:justify-end">
            <div
              className="w-full max-w-md rounded-2xl overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: "1px solid rgba(6,182,212,0.22)",
                boxShadow: "0 0 60px rgba(6,182,212,0.14), 0 0 0 1px rgba(6,182,212,0.06)",
              }}
            >
              {/* Title bar */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-b"
                style={{ background: "var(--bg-card-elevated)", borderColor: "rgba(148,163,184,0.12)" }}
              >
                <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#28CA41]" />
                <span className="ml-3 text-xs font-mono" style={{ color: "var(--text-muted)" }}>developer.ts</span>
                <span className="ml-auto text-xs font-mono" style={{ color: "#06B6D4" }}>● TypeScript</span>
              </div>

              {/* Code body */}
              <div className="flex" aria-hidden="true">
                {/* Line numbers */}
                <div
                  className="select-none py-5 px-3 text-xs font-mono leading-relaxed text-right border-r"
                  style={{ color: "var(--text-muted)", borderColor: "rgba(148,163,184,0.08)", minWidth: "2.5rem" }}
                >
                  {heroCodeLines.map((_, i) => <div key={i}>{i + 1}</div>)}
                </div>

                {/* Tokens */}
                <pre className="flex-1 py-5 px-4 text-xs font-mono leading-relaxed overflow-x-auto">
                  {heroCodeLines.map((line, li) => (
                    <div key={li} style={{ paddingLeft: `${(line.indent ?? 0) * 1.25}rem` }}>
                      {line.tokens.map((t, ti) => (
                        <span key={ti} style={{ color: colorMap[t.color] ?? "#F1F5F9" }}>{t.text}</span>
                      ))}
                      {line.hasCursor && <BlinkingCursor />}
                    </div>
                  ))}
                </pre>
              </div>

              {/* Status bar */}
              <div
                className="flex items-center justify-between px-4 py-2 border-t text-xs font-mono"
                style={{ background: "var(--bg-card-elevated)", borderColor: "rgba(148,163,184,0.08)", color: "var(--text-muted)" }}
              >
                <span>TypeScript</span>
                <span className="flex items-center gap-1.5" style={{ color: "#06B6D4" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
                  Ready
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div variants={itemVariants} className="flex justify-center mt-20">
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center gap-2 opacity-40 hover:opacity-70 transition-opacity duration-300 focus-visible:outline-none"
            aria-label="Scroll to About section"
          >
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase" style={{ color: "var(--text-muted)" }}>Scroll</span>
            <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, var(--text-muted), transparent)" }} />
            {/* chevron */}
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--text-muted)" }} />
            </svg>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
