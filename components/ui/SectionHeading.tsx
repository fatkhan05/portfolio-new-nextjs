import { cn } from "@/lib/utils";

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
  // Split title so we can accent a specific word
  const renderTitle = () => {
    if (!accentWord) return title;
    const idx = title.lastIndexOf(accentWord);
    if (idx === -1) return title;
    const before = title.slice(0, idx);
    const after = title.slice(idx + accentWord.length);
    return (
      <>
        {before}
        <span className="gradient-text">{accentWord}</span>
        {after}
      </>
    );
  };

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
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
        {renderTitle()}
      </h2>
      {description && (
        <p className="max-w-xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {description}
        </p>
      )}
    </div>
  );
}
