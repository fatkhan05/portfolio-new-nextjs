import type { StatItem } from "@/types";
import { skillCategories } from "@/data/skills";

// Counted from the Skills section so the two never disagree.
const technologyCount = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);

// Shown in the About section and, for the first two, beside the hero sphere.
export const stats: StatItem[] = [
  { value: "3+",  label: "Years Experience"   },
  { value: "10+", label: "Projects Completed" },
  { value: String(technologyCount), label: "Technologies" },
];
