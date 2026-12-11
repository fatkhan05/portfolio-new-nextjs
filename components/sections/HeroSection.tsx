"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import SocialLinks from "@/components/ui/SocialLinks";
import RevealWords from "@/components/interactive/RevealWords";
import Magnetic from "@/components/interactive/Magnetic";
import InteractionHint from "@/components/interactive/InteractionHint";
import HeroFacts, { type HeroFact } from "@/components/interactive/HeroFacts";
import { socialLinks } from "@/data/social-links";
import { experiences } from "@/data/experience";
import { stats } from "@/data/stats";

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

const current = experiences[0];

// Every fact here already appears elsewhere on the page: the current role in Experience,
// the figures in About, and the core stack in Skills.
const facts: HeroFact[] = [
  { id: "now", label: "Now", value: current.position, detail: `${current.company} · ${current.period}` },
  { id: "years", label: stats[0].label, value: stats[0].value, figure: true },
  { id: "projects", label: stats[1].label, value: stats[1].value, figure: true },
  { id: "stack", label: "Core stack", value: "Go · Laravel · React · Next.js · TypeScript" },
];

export default function HeroSection() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-svh flex items-center pt-28 pb-16 px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-12 items-center">
          <div className="flex flex-col gap-7" data-hero-text>
            <motion.p
              variants={itemVariants}
              className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="h-2 w-2 rounded-full bg-[#34D399]" aria-hidden="true" />
              Available for New Opportunities
            </motion.p>

            <div className="flex flex-col gap-3">
              <h1 className="flex flex-col gap-1" style={{ color: "var(--text-primary)" }}>
                <span className="text-xl sm:text-2xl font-medium tracking-tight" style={{ color: "var(--text-secondary)" }}>
                  <RevealWords text="Hi, I'm" trigger="mount" delay={0.2} />
                </span>{" "}
                <span className="text-[clamp(2.75rem,13vw,3.75rem)] sm:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] font-bold tracking-[-0.035em] leading-[0.95]">
                  <RevealWords text="Fatkhan Akbar" trigger="mount" delay={0.35} />
                </span>
              </h1>
              <motion.p
                variants={itemVariants}
                className="hero-role text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight"
              >
                Software Engineer
              </motion.p>
            </div>

            <motion.div variants={itemVariants}>
              <p className="text-[0.9375rem] leading-7 max-w-lg" style={{ color: "var(--text-secondary)" }}>
                Software Engineer with 3+ years of experience building web applications, scalable
                systems, and digital products. Currently building backend services in Go and
                Laravel for a Leads Management System.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="https://docs.google.com/document/d/1YgyiCLXqUeX-twrZF0PRsZxu3qTTPvNJ/edit?rtpof=true&sd=true"
                  download
                  className="project-link-primary inline-flex min-h-11 items-center gap-2 px-6 rounded-full text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B17]"
                  aria-label="Download Fatkhan Akbar's CV (PDF)"
                  target="_blank"
                >
                  <Download size={15} aria-hidden="true" />
                  Download CV
                </a>
              </Magnetic>

              <Magnetic>
                <button
                  onClick={scrollToContact}
                  className="hero-outline-btn inline-flex min-h-11 items-center gap-2 px-6 rounded-full text-sm font-semibold active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
                >
                  Contact Me
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </Magnetic>
            </motion.div>


            <motion.div variants={itemVariants} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>Find me on:</span>
                <SocialLinks links={socialLinks} />
              </div>
              <InteractionHint className="max-w-xs" />
            </motion.div>
          </div>

          {/* Space for the particle sphere, which the fixed WebGL canvas draws behind this column. */}
          <div className="hidden lg:block h-[460px]" aria-hidden="true" />
        </div>

        {/* Not wrapped in a motion element: a transform there would offset the placed callouts. */}
        <HeroFacts facts={facts} />

        <motion.div variants={itemVariants} className="flex justify-center mt-10">
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity duration-300 focus-visible:outline-none"
            aria-label="Scroll to About section"
          >
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase" style={{ color: "var(--text-secondary)" }}>Scroll</span>
            <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, var(--text-secondary), transparent)" }} />
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--text-secondary)" }} />
            </svg>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
