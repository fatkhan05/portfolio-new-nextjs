import type { ExperienceItem } from "@/types";

// Newest first: the first entry is also shown as the current role in the hero.
export const experiences: ExperienceItem[] = [
  {
    id: "pt-qonex-indonesia-solusi",
    position: "Backend Developer",
    company: "PT Qonex Indonesia Solusi",
    period: "Nov 2026 – Present",
    tags: ["Go", "Laravel", "PHP"],
    responsibilities: [
      "Build backend features in Go and Laravel for an LMS (Leads Management System) application.",
      "Write the APIs the application uses to record, update and track leads.",
      "Design database tables and business logic for lead data.",
      "Maintain and fix existing PHP and Laravel code.",
    ],
  },
  {
    id: "pt-textilindo",
    position: "System Analyst & IT Developer",
    company: "PT Textilindo",
    period: "Feb 2025 – Oct 2026",
    tags: ["Laravel", "PHP", "ERP", "REST API", "CEISA 4.0"],
    responsibilities: [
      "Analyzed business processes and identified where operations could improve.",
      "Built applications and automation tools that reduced manual work.",
      "Integrated business systems with the ERP and external platforms through REST APIs.",
      "Worked on the integration between the ERP and CEISA 4.0 (Indonesia's customs system) to automate import document workflows.",
    ],
    achievement:
      "Preparing one PIB (import declaration) document by hand took about 45 minutes. The integration was designed to transfer this data automatically to cut that manual work.",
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
