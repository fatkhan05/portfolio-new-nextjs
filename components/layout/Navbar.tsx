"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Projects", href: "projects" },
  { label: "Skills", href: "skills" },
  { label: "Experience", href: "experience" },
  { label: "Contact", href: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll-spy: observe sections
  useEffect(() => {
    const sectionIds = navItems.map((n) => n.href);

    const observers: IntersectionObserver[] = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null as unknown as IntersectionObserver;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      obs.observe(el);
      return obs;
    });

    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  // Backdrop blur after scroll
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 transition-all duration-300"
      role="banner"
    >
      {/* Pill container */}
      <nav
        className={cn(
          "flex items-center justify-between gap-2 px-3.5 py-2 rounded-full border transition-all duration-300",
          scrolled
            ? "shadow-[0_4px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            : "backdrop-blur-md"
        )}
        style={{
          background: scrolled
            ? "rgba(11,16,32,0.92)"
            : "rgba(11,16,32,0.75)",
          border: "1px solid var(--border)",
          maxWidth: "800px",
          width: "100%",
        }}
        aria-label="Main navigation"
      >
        {/* Brand Logo < FA /> */}
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold font-mono tracking-tight transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] group cursor-pointer"
          style={{
            background: "rgba(14, 20, 36, 0.85)",
            border: "1px solid rgba(6, 182, 212, 0.45)",
            boxShadow: "0 0 14px rgba(6, 182, 212, 0.22)",
          }}
          aria-label="Fatkhan Akbar Home"
        >
          <span className="text-[#06B6D4] font-bold group-hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.85)] transition-all">
            &lt;
          </span>
          <span className="text-white font-extrabold tracking-wider px-1 text-xs">
            FA
          </span>
          <span className="text-[#06B6D4] font-bold group-hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.85)] transition-all">
            /&gt;
          </span>
        </button>

        {/* Desktop nav items */}
        <ul className="hidden md:flex items-center gap-0.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <button
                  onClick={() => scrollTo(item.href)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]",
                    isActive
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                  style={
                    isActive
                      ? {
                        background: "rgba(59,130,246,0.25)",
                        border: "1px solid rgba(59,130,246,0.35)",
                        color: "#fff",
                      }
                      : undefined
                  }
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* CTA button — always visible */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollTo("contact")}
            className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] hover:brightness-110 active:scale-95 shadow-[0_0_14px_rgba(6,182,212,0.25)]"
            style={{
              background: "var(--accent-cyan)",
              color: "var(--bg-base)",
            }}
          >
            Let&apos;s Talk
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-1.5 rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
            style={{ border: "1px solid var(--border)", color: "var(--text-secondary)" }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute top-[calc(100%+0.5rem)] left-4 right-4 rounded-2xl border p-3 flex flex-col gap-1 md:hidden backdrop-blur-xl"
          style={{
            background: "rgba(11,16,32,0.97)",
            border: "1px solid var(--border)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
          }}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className={cn(
                  "w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                  isActive
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]"
                )}
                style={
                  isActive
                    ? { background: "rgba(59,130,246,0.2)", color: "#fff" }
                    : undefined
                }
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
