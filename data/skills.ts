import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "FRONTEND",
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
    label: "BACKEND",
    subtitle: "Services & APIs",
    color: "blue",
    skills: [
      { name: "Laravel" },
      { name: "PHP" },
      { name: "Node.js" },
      { name: "REST API" },
    ],
  },
  {
    id: "database",
    label: "DATABASE",
    subtitle: "Data & persistence",
    color: "purple",
    skills: [
      { name: "MySQL" },
      { name: "PostgreSQL" },
    ],
  },
  {
    id: "tools",
    label: "TOOLS",
    subtitle: "Workflow & delivery",
    color: "green",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
    ],
  },
];
