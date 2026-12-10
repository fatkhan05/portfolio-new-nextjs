"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import SocialLinks from "@/components/ui/SocialLinks";
import { TextScanner } from "@/components/ui/animated-text-10";
import RevealWords from "@/components/interactive/RevealWords";
import Magnetic from "@/components/interactive/Magnetic";
import InteractionHint from "@/components/interactive/InteractionHint";
import { socialLinks } from "@/data/social-links";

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
          <div className="flex flex-col gap-7">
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

            <div className="flex flex-col gap-1">
              <h1
                className="text-[clamp(1.875rem,9.4vw,2.25rem)] sm:text-6xl lg:text-[4rem] font-bold tracking-tight leading-[1.08]"
                style={{ color: "var(--text-primary)" }}
              >
                <RevealWords text="Hi, I'm Fatkhan Akbar" trigger="mount" delay={0.25} />
              </h1>
              <motion.div variants={itemVariants}>
                <TextScanner
                  text="Software Engineer"
                  inkColor="#06B6D4"
                  accentColor="#22D3EE"
                  duration={3}
                  className="text-[clamp(1.875rem,9.4vw,2.25rem)] sm:text-6xl lg:text-[4rem] font-bold tracking-tight leading-[1.08]"
                />
              </motion.div>
            </div>

            <motion.div variants={itemVariants}>
              <p className="text-[0.9375rem] leading-7 max-w-lg" style={{ color: "var(--text-secondary)" }}>
                Software Engineer with 3+ years of experience building web applications, scalable
                systems, and digital products. Currently developing AI automation and business
                process integration solutions.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <Magnetic>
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
              </Magnetic>

              <Magnetic>
                <button
                  onClick={scrollToContact}
                  className="hero-outline-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
                >
                  Contact Me
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </Magnetic>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>Find me on:</span>
              <SocialLinks links={socialLinks} />
            </motion.div>

            <InteractionHint className="max-w-xs" />
          </div>

          {/* Space for the particle sphere, which the fixed WebGL canvas draws behind this column. */}
          <div className="hidden lg:block h-[460px]" aria-hidden="true" />
        </div>

        <motion.div variants={itemVariants} className="flex justify-center mt-16">
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center gap-2 opacity-40 hover:opacity-70 transition-opacity duration-300 focus-visible:outline-none"
            aria-label="Scroll to About section"
          >
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase" style={{ color: "var(--text-muted)" }}>Scroll</span>
            <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, var(--text-muted), transparent)" }} />
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--text-muted)" }} />
            </svg>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
