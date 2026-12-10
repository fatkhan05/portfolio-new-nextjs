"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home",     href: "#home"       },
  { name: "About",    href: "#about"      },
  { name: "Projects", href: "#projects"   },
  { name: "Skills",   href: "#skills"     },
  { name: "Experience", href: "#experience" },
  { name: "Contact",  href: "#contact"    },
];

const EXPAND_SCROLL_THRESHOLD = 80;

// ─── Animation variants ───────────────────────────────────────────────────────

const containerVariants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      y:               { type: "spring" as const, damping: 18, stiffness: 250 },
      opacity:         { duration: 0.3 },
      type:            "spring" as const,
      damping:         20,
      stiffness:       300,
      staggerChildren: 0.07,
      delayChildren:   0.2,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3rem",
    transition: {
      type:             "spring" as const,
      damping:          20,
      stiffness:        300,
      when:             "afterChildren" as const,
      staggerChildren:  0.05,
      staggerDirection: -1 as const,
    },
  },
};

const logoVariants = {
  expanded:  { opacity: 1, x: 0,   rotate: 0,    transition: { type: "spring" as const, damping: 15 } },
  collapsed: { opacity: 0, x: -25, rotate: -180, transition: { duration: 0.3 } },
};

const itemVariants = {
  expanded:  { opacity: 1, x: 0,   scale: 1,    transition: { type: "spring" as const, damping: 15 } },
  collapsed: { opacity: 0, x: -20, scale: 0.95, transition: { duration: 0.2 } },
};

const collapsedIconVariants = {
  expanded:  { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  collapsed: {
    opacity: 1,
    scale:   1,
    transition: { type: "spring" as const, damping: 15, stiffness: 300, delay: 0.15 },
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

export function AnimatedNavFramer() {
  const [isExpanded, setExpanded] = React.useState(true);

  const { scrollY }               = useScroll();
  const lastScrollY               = React.useRef(0);
  const scrollPositionOnCollapse  = React.useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;

    if (isExpanded && latest > previous && latest > 150) {
      setExpanded(false);
      scrollPositionOnCollapse.current = latest;
    } else if (
      !isExpanded &&
      latest < previous &&
      scrollPositionOnCollapse.current - latest > EXPAND_SCROLL_THRESHOLD
    ) {
      setExpanded(true);
    }

    lastScrollY.current = latest;
  });

  /** When collapsed, clicking the pill re-expands instead of following the link */
  const handleNavClick = (e: React.MouseEvent) => {
    if (!isExpanded) {
      e.preventDefault();
      setExpanded(true);
    }
  };

  return (
    <>
    <MobileNav />
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden sm:block">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={isExpanded ? "expanded" : "collapsed"}
        variants={containerVariants}
        whileHover={!isExpanded ? { scale: 1.1 } : {}}
        whileTap={!isExpanded ? { scale: 0.95 } : {}}
        onClick={handleNavClick}
        className={cn(
          "flex items-center overflow-hidden rounded-full border bg-background/80 shadow-lg backdrop-blur-sm h-12",
          !isExpanded && "cursor-pointer justify-center"
        )}
        style={{
          borderColor: "rgba(148,163,184,0.18)",
          backgroundColor: "rgba(11,16,32,0.85)",
        }}
      >
        {/* Brand Logo < FA /> */}
        <motion.div
          variants={logoVariants}
          className="flex-shrink-0 flex items-center font-mono text-xs font-bold pl-4 pr-2 select-none cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="text-[#06B6D4] font-bold">&lt;</span>
          <span className="text-white font-extrabold tracking-wider px-0.5">FA</span>
          <span className="text-[#06B6D4] font-bold">/&gt;</span>
        </motion.div>

        {/* Nav links */}
        <motion.div
          className={cn(
            "flex items-center gap-1 sm:gap-2 pr-4",
            !isExpanded && "pointer-events-none"
          )}
        >
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              variants={itemVariants}
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-medium text-slate-400 hover:text-white transition-colors px-2.5 py-1 rounded-full hover:bg-white/10 whitespace-nowrap"
            >
              {item.name}
            </motion.a>
          ))}
        </motion.div>

        {/* Collapsed-state icon (Menu) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            variants={collapsedIconVariants}
            animate={isExpanded ? "expanded" : "collapsed"}
          >
            <Menu className="h-5 w-5 text-cyan-400" />
          </motion.div>
        </div>
      </motion.nav>
    </div>
    </>
  );
}

// Below 640px the six links do not fit in one row, so phones get a labelled menu button instead.
function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="fixed top-3 inset-x-3 z-50 sm:hidden">
      <nav
        aria-label="Main"
        className="flex h-12 items-center justify-between rounded-full border pl-4 pr-1 shadow-lg backdrop-blur-sm"
        style={{ borderColor: "rgba(148,163,184,0.18)", backgroundColor: "rgba(11,16,32,0.85)" }}
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="flex h-11 items-center font-mono text-xs font-bold select-none"
          aria-label="Fatkhan Akbar, back to top"
        >
          <span className="text-[#06B6D4]">&lt;</span>
          <span className="text-white font-extrabold tracking-wider px-0.5">FA</span>
          <span className="text-[#06B6D4]">/&gt;</span>
        </a>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav-links"
          className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 active:bg-white/15"
        >
          {open ? <X className="h-4 w-4 text-cyan-400" aria-hidden="true" /> : <Menu className="h-4 w-4 text-cyan-400" aria-hidden="true" />}
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-nav-links"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mt-2 flex flex-col gap-1 rounded-2xl border p-2 shadow-lg backdrop-blur-sm"
            style={{ borderColor: "rgba(148,163,184,0.18)", backgroundColor: "rgba(11,16,32,0.95)" }}
          >
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center rounded-xl px-4 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
