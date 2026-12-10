import type { ExperienceItem } from "@/types";

export const experiences: ExperienceItem[] = [
  {
    id: "pt-textilindo",
    position: "System Analyst & IT Developer",
    company: "PT Textilindo",
    period: "Jan 2026 – Present",
    tags: ["Laravel", "PHP", "ERP", "REST API", "CEISA 4.0"],
    responsibilities: [
      "Analyze business processes and identify where operations can improve.",
      "Build applications and automation tools that reduce manual work.",
      "Integrate business systems with the ERP and external platforms through REST APIs.",
      "Build the integration between the ERP and CEISA 4.0 (Indonesia's customs system) to automate import document workflows.",
    ],
    achievement:
      "Preparing one PIB (import declaration) document by hand took about 45 minutes. The integration is designed to transfer this data automatically to cut that manual work.",
  },
  {
    id: "cv-natusi",
    position: "Full Stack Web Developer",
    company: "CV Natusi",
    period: "Jul 2023 – Jan 2025",
    tags: ["Laravel", "PHP", "MySQL", "REST API", "MVC"],
    responsibilities: [
      "Developed and maintained web applications using Laravel and PHP.",
      "Built REST APIs and database-driven applications.",
      "Implemented application features using MVC architecture.",
      "Troubleshot bugs and improved application reliability.",
      "Supported application deployment and maintenance.",
    ],
  },
];
