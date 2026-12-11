import { cn } from "@/lib/utils";
import RevealWords from "@/components/interactive/RevealWords";

interface SectionHeadingProps {
  label?: string;
  title: string;
  /** The last word (or specific word) to render in accent gradient */
  accentWord?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  accentWord,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center", className)}>
      {label && (
        <span
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase"
          style={{ color: "var(--accent-cyan)" }}
        >
          <span
            className="inline-block w-4 h-px"
            style={{ background: "var(--accent-cyan)" }}
          />
          {label}
          <span
            className="inline-block w-4 h-px"
            style={{ background: "var(--accent-cyan)" }}
          />
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]" style={{ color: "var(--text-primary)" }}>
        <RevealWords text={title} accentWord={accentWord} />
      </h2>
      {description && (
        <p className="max-w-xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {description}
        </p>
      )}
    </div>
  );
}
