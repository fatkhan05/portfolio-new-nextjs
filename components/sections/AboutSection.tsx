import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import OrbitDiagram from "@/components/ui/OrbitDiagram";
import CountUp from "@/components/interactive/CountUp";
import type { StatItem } from "@/types";

const stats: StatItem[] = [
  { value: "3+",  label: "Years Experience"   },
  { value: "10+", label: "Projects Completed" },
  { value: "13",  label: "Technologies"       },
];

const aboutCodeLines = [
  { tokens: [{ text: "// About me", color: "#64748B" }] },
  { tokens: [{ text: "", color: "" }] },
  {
    tokens: [
      { text: "const ",        color: "#C084FC" },
      { text: "skills",        color: "#06B6D4" },
      { text: " = [",          color: "#F1F5F9" },
      { text: '"Web Dev"',     color: "#4ADE80" },
      { text: ",",             color: "#F1F5F9" },
    ],
  },
  {
    tokens: [
      { text: '  "API Dev"',    color: "#4ADE80" },
      { text: ", ",             color: "#F1F5F9" },
      { text: '"Automation"',  color: "#4ADE80" },
      { text: ",",             color: "#F1F5F9" },
    ],
  },
  {
    tokens: [
      { text: '  "AI Automation"', color: "#4ADE80" },
      { text: "];",              color: "#F1F5F9" },
    ],
  },
  { tokens: [{ text: "", color: "" }] },
  {
    tokens: [
      { text: "return ",       color: "#C084FC" },
      { text: "passionate",    color: "#06B6D4" },
      { text: "(skills);",     color: "#F1F5F9" },
    ],
  },
];

const statGlows = [
  { border: "rgba(6,182,212,0.40)",  shadow: "0 0 20px rgba(6,182,212,0.15)" },
  { border: "rgba(59,130,246,0.40)", shadow: "0 0 20px rgba(59,130,246,0.15)" },
  { border: "rgba(168,85,247,0.40)", shadow: "0 0 20px rgba(168,85,247,0.15)" },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-4 overflow-hidden">
      {/* section glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #06B6D4 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left ──────────────────────────────────────────────── */}
          <div className="flex flex-col gap-8">
            <ScrollReveal>
              <SectionHeading label="Who I Am" title="About Me" accentWord="Me" align="left" />
            </ScrollReveal>

            <ScrollReveal delay={1}>
              <p className="text-[0.9375rem] leading-7" style={{ color: "var(--text-secondary)" }}>
                Hello, I&apos;m Fatkhan — dedicated to continuously expanding my knowledge and
                skills as a Software Engineer and learning new technologies. I build web
                applications, business process automation systems, APIs, and AI-powered solutions
                to solve real-world problems.
              </p>
            </ScrollReveal>

            {/* Terminal code card */}
            <ScrollReveal delay={2}>
              <div
                className="rounded-xl overflow-hidden"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid rgba(6,182,212,0.20)",
                  boxShadow: "0 0 28px rgba(6,182,212,0.08)",
                }}
                aria-hidden="true"
              >
                <div
                  className="flex items-center gap-2 px-4 py-2.5 border-b"
                  style={{ background: "var(--bg-card-elevated)", borderColor: "rgba(148,163,184,0.10)" }}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28CA41]" />
                  <span className="ml-2 text-xs font-mono" style={{ color: "var(--text-muted)" }}>profile.ts</span>
                </div>
                <pre className="p-4 text-xs font-mono leading-relaxed">
                  {aboutCodeLines.map((line, i) => (
                    <div key={i}>
                      {line.tokens.map((t, j) => (
                        <span key={j} style={{ color: t.color || "inherit" }}>{t.text}</span>
                      ))}
                    </div>
                  ))}
                </pre>
              </div>
            </ScrollReveal>

            {/* Stats — glassmorphism glow cards */}
            <ScrollReveal delay={3}>
              <div className="grid grid-cols-3 gap-3">
                {stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="stat-card flex flex-col items-center gap-1.5 rounded-xl p-4 text-center cursor-default"
                    style={{
                      background: "rgba(14,20,36,0.60)",
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                      border: `1px solid ${statGlows[i].border}`,
                      boxShadow: statGlows[i].shadow,
                    }}
                  >
                    <CountUp value={stat.value} className="text-2xl font-bold gradient-text tabular-nums" />
                    <span className="text-xs leading-tight" style={{ color: "var(--text-muted)" }}>{stat.label}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* ── Right — Orbit illustration ───────────────────────── */}
          <ScrollReveal delay={2}>
            <div className="flex justify-center">
              <OrbitDiagram />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
