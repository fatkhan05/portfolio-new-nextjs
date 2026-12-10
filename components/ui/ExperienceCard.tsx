import { cn } from "@/lib/utils";
import type { ExperienceItem } from "@/types";

// Per-tag pill styles matching project card palette
const tagPalette: Record<string, { bg: string; text: string; border: string }> = {
  "Laravel":    { bg: "rgba(251,113,133,0.12)", text: "#FDA4AF", border: "rgba(251,113,133,0.28)" },
  "PHP":        { bg: "rgba(139,92,246,0.12)",  text: "#C4B5FD", border: "rgba(139,92,246,0.28)"  },
  "MySQL":      { bg: "rgba(234,179,8,0.12)",   text: "#FDE68A", border: "rgba(234,179,8,0.28)"   },
  "REST API":   { bg: "rgba(6,182,212,0.12)",   text: "#67E8F9", border: "rgba(6,182,212,0.28)"   },
  "ERP":        { bg: "rgba(251,191,36,0.12)",  text: "#FDE68A", border: "rgba(251,191,36,0.28)"  },
  "CEISA 4.0":  { bg: "rgba(168,85,247,0.12)",  text: "#D8B4FE", border: "rgba(168,85,247,0.28)"  },
  "MVC":        { bg: "rgba(74,222,128,0.10)",  text: "#86EFAC", border: "rgba(74,222,128,0.25)"  },
  "Node.js":    { bg: "rgba(74,222,128,0.10)",  text: "#86EFAC", border: "rgba(74,222,128,0.25)"  },
};
const tagFallback = { bg: "rgba(59,130,246,0.10)", text: "#93C5FD", border: "rgba(59,130,246,0.25)" };

interface ExperienceCardProps {
  item: ExperienceItem;
  isLast?: boolean;
  className?: string;
}

export default function ExperienceCard({ item, isLast = false, className }: ExperienceCardProps) {
  return (
    <div className={cn("relative flex gap-5", className)}>
      {/* Timeline spine */}
      <div className="flex flex-col items-center flex-shrink-0 pt-1">
        {/* Glow dot */}
        <div
          className="w-3.5 h-3.5 rounded-full flex-shrink-0"
          style={{
            background: "var(--accent-cyan)",
            boxShadow: "0 0 0 3px rgba(6,182,212,0.20), 0 0 14px rgba(6,182,212,0.50)",
          }}
          aria-hidden="true"
        />
        {/* Gradient line */}
        {!isLast && (
          <div
            className="w-px flex-1 mt-2 timeline-line"
            style={{ minHeight: "2rem" }}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Card */}
      <div
        className="experience-card flex-1 mb-10 rounded-xl p-5 flex flex-col gap-3"
        style={{
          background: "linear-gradient(135deg, rgba(14,20,36,0.95) 0%, rgba(11,16,32,0.95) 100%)",
          border: "1px solid rgba(6,182,212,0.18)",
          boxShadow: "0 0 22px rgba(6,182,212,0.07)",
        }}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
              {item.position}
            </h3>
            <p className="text-sm font-semibold mt-0.5 gradient-text">{item.company}</p>
          </div>
          <span
            className="text-xs px-3 py-1 rounded-full flex-shrink-0"
            style={{
              background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.22)",
              color: "var(--text-secondary)",
            }}
          >
            {item.period}
          </span>
        </div>

        {/* Skill pill tags */}
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map(tag => {
            const p = tagPalette[tag] ?? tagFallback;
            return (
              <span
                key={tag}
                className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide"
                style={{ background: p.bg, color: p.text, border: `1px solid ${p.border}` }}
              >
                {tag}
              </span>
            );
          })}
        </div>

        {/* Responsibilities */}
        <ul className="flex flex-col gap-2 mt-1">
          {item.responsibilities.map((resp, i) => (
            <li key={i} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              <span
                className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                style={{ background: "var(--accent-cyan)", opacity: 0.6 }}
                aria-hidden="true"
              />
              {resp}
            </li>
          ))}
        </ul>

        {/* Achievement callout */}
        {item.achievement && (
          <div
            className="mt-1 rounded-lg p-3.5 text-xs leading-relaxed"
            style={{
              background: "rgba(6,182,212,0.06)",
              borderLeft: "2px solid rgba(6,182,212,0.60)",
              color: "var(--text-secondary)",
            }}
          >
            <span className="font-semibold" style={{ color: "var(--accent-cyan)" }}>Goal: </span>
            {item.achievement}
          </div>
        )}
      </div>
    </div>
  );
}
