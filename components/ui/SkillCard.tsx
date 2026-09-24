import { cn } from "@/lib/utils";
import type { SkillCategory } from "@/types";
import TechIcon from "@/components/ui/TechIcon";

interface SkillCardProps {
  category: SkillCategory;
  className?: string;
}

export default function SkillCard({ category, className }: SkillCardProps) {
  return (
    <div
      className={cn(
        "skill-card group flex flex-col gap-5 rounded-2xl p-6 transition-all duration-300",
        className
      )}
      style={{
        background: "rgba(14, 20, 36, 0.70)",
        border: "1px solid rgba(148, 163, 184, 0.12)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      {/* Category Header */}
      <div className="flex flex-col gap-1">
        <h3 className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#06B6D4] uppercase">
          {category.label}
        </h3>
        {category.subtitle && (
          <p className="text-xs text-slate-400 font-normal">
            {category.subtitle}
          </p>
        )}
      </div>

      {/* Tech Items Stack */}
      <div className="flex flex-col gap-2.5">
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            className="group/item flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#0F172A]/70 border border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-800/80 hover:shadow-[0_0_16px_rgba(6,182,212,0.15)] transition-all duration-300 cursor-default"
          >
            {/* Official Brand Logo Box */}
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-slate-900/90 border border-slate-700/60 group-hover/item:border-cyan-400/80 group-hover/item:shadow-[0_0_12px_rgba(6,182,212,0.35)] transition-all flex-shrink-0 select-none overflow-hidden p-1">
              <TechIcon name={skill.name} size={15} />
            </div>

            {/* Skill Name */}
            <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover/item:text-white transition-colors">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
