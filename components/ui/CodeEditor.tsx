import { cn } from "@/lib/utils";
import BlinkingCursor from "@/components/ui/BlinkingCursor";

interface CodeEditorProps {
  className?: string;
  title?: string;
  lines: CodeLine[];
}

export interface CodeLine {
  indent?: number;
  hasCursor?: boolean;
  tokens: CodeToken[];
}

export interface CodeToken {
  text: string;
  color: "cyan" | "blue" | "purple" | "green" | "muted" | "white" | "orange" | "yellow";
}

const tokenColors: Record<CodeToken["color"], string> = {
  cyan:   "#06B6D4",
  blue:   "#60A5FA",
  purple: "#C084FC",
  green:  "#4ADE80",
  muted:  "#64748B",
  white:  "#F1F5F9",
  orange: "#FB923C",
  yellow: "#FACC15",
};

export default function CodeEditor({ className, title = "developer.ts", lines }: CodeEditorProps) {
  return (
    <div
      className={cn(
        "rounded-xl border overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.12)]",
        className
      )}
      style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
      aria-hidden="true"
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{
          background: "var(--bg-card-elevated)",
          borderColor: "var(--border)",
        }}
      >
        {/* Traffic lights */}
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28CA41]" />
        <span
          className="ml-3 text-xs font-mono"
          style={{ color: "var(--text-muted)" }}
        >
          {title}
        </span>
      </div>

      {/* Code body */}
      <pre className="p-5 text-xs font-mono leading-relaxed overflow-x-auto">
        {lines.map((line, lineIdx) => (
          <div key={lineIdx} style={{ paddingLeft: `${(line.indent ?? 0) * 1.25}rem` }}>
            {line.tokens.map((token, tokenIdx) => (
              <span key={tokenIdx} style={{ color: tokenColors[token.color] }}>
                {token.text}
              </span>
            ))}
            {line.hasCursor && <BlinkingCursor />}
          </div>
        ))}
      </pre>
    </div>
  );
}
