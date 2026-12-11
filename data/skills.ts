import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    subtitle: "Interfaces & experience",
    color: "cyan",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "JavaScript" },
      { name: "TypeScript" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    subtitle: "Services & APIs",
    color: "blue",
    skills: [
      { name: "Go" },
      { name: "Laravel" },
      { name: "PHP" },
      { name: "Node.js" },
      { name: "REST API" },
    ],
  },
  {
    id: "database",
    label: "Database",
    subtitle: "Data & persistence",
    color: "purple",
    skills: [
      { name: "MySQL" },
      { name: "PostgreSQL" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    subtitle: "Workflow & delivery",
    color: "green",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
    ],
  },
];
