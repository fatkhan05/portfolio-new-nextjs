import type { ExperienceItem } from "@/types";

export const experiences: ExperienceItem[] = [
  {
    id: "pt-textilindo",
    position: "System Analyst & IT Developer",
    company: "PT Textilindo",
    period: "Jan 2026 – Present",
    tags: ["Laravel", "PHP", "ERP", "REST API", "CEISA 4.0"],
    responsibilities: [
      "Analyze business processes and identify opportunities for operational improvement.",
      "Develop applications and automation solutions to reduce manual work.",
      "Integrate business systems with ERP services and external platforms.",
      "Develop an ERP and CEISA 4.0 integration to automate import document workflows.",
      "Work on API integrations and business process optimization.",
    ],
    achievement:
      "Previously manual PIB document preparation took approximately 45 minutes per document. The integration aims to reduce manual processing through automated data transfer.",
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
