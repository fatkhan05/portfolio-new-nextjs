import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CountUp from "@/components/interactive/CountUp";
import ScrollLitText from "@/components/interactive/ScrollLitText";
import type { StatItem } from "@/types";

const stats: StatItem[] = [
  { value: "3+",  label: "Years Experience"   },
  { value: "10+", label: "Projects Completed" },
  { value: "13",  label: "Technologies"       },
];

const focusAreas = ["Web Dev", "API Dev", "Automation", "AI Automation"];

const intro =
  "Hello, I'm Fatkhan — dedicated to continuously expanding my knowledge and skills as a Software Engineer and learning new technologies. I build web applications, business process automation systems, APIs, and AI-powered solutions to solve real-world problems.";

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-4">
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-16">
        <div className="flex flex-col gap-12 sm:gap-14">
          <ScrollReveal>
            <SectionHeading label="Who I Am" title="About Me" accentWord="Me" align="left" />
          </ScrollReveal>

          <ScrollLitText
            text={intro}
            className="max-w-[46rem] text-xl sm:text-2xl lg:text-[1.75rem] font-medium leading-[1.5] tracking-tight"
          />

          <ScrollReveal>
            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: "var(--text-secondary)" }}>
                Focus
              </p>
              <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-lg sm:text-xl font-medium" style={{ color: "var(--text-primary)" }}>
                {focusAreas.map((area, i) => (
                  <li key={area} className="flex items-center gap-3">
                    {area}
                    {i < focusAreas.length - 1 && (
                      <span className="text-[#06B6D4]" aria-hidden="true">/</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <dl className="about-stats grid grid-cols-3 border-t" style={{ borderColor: "var(--border)" }}>
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-2 pt-6 pr-3 sm:pr-6">
                  <dt className="order-2 text-xs sm:text-sm leading-snug" style={{ color: "var(--text-secondary)" }}>
                    {stat.label}
                  </dt>
                  <dd className="order-1">
                    <CountUp
                      value={stat.value}
                      className="text-4xl sm:text-6xl font-semibold tracking-tight tabular-nums"
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>

        {/* Right column is left open: the particle rings sit here on large screens */}
        <div className="hidden lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}
