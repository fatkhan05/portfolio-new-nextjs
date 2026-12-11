import type { Project } from "@/types";

// featured: true  → a large stacked panel, in the order listed here.
// featured: false → a row in the "More projects" list below the panels.
// Images go in public/image/project; 16:10 or wider screenshots fit both layouts best.

export const projects: Project[] = [
  {
    id: "cinema-ticketing-system",
    title: "Cinema Ticketing System",
    description:
      "A cinema ticketing app for browsing showtimes, choosing seats, and booking tickets.",
    image: "/image/project/tiket_bioskop.png",
    tags: ["Laravel", "PHP", "MySQL", "REST API"],
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
  {
    id: "building-brand",
    title: "Building Brand: Company Profile & E-Commerce",
    description:
      "A company profile and e-commerce site that syncs product data with the company's ERP.",
    image: "/image/project/textilindo.jpeg",
    tags: ["Next.js", "TypeScript", "ERP", "Supabase", "REST API"],
    githubUrl: null,
    liveUrl: "https://textilindo.com/",
    featured: true,
  },
  {
    id: "sentra-analitik",
    title: "Sentra Asia Mold",
    description:
      "An analytics dashboard with interactive charts for tracking business metrics.",
    image: "/image/project/mockup-sam.png",
    tags: ["Next.js", "TypeScript", "REST API"],
    githubUrl: null,
    liveUrl: "https://sentraasia.com/",
    featured: true,
  },
  {
    id: "web-profile-digital-kreatif-pro",
    title: "Web Profile Digital Kreatif Pro",
    description:
      "A company profile website for Digital Kreatif Pro that presents the company's services and capabilities.",
    image: "/image/project/mockup-kreatif-pro.png",
    tags: ["Laravel", "TypeScript", "Tailwind CSS"],
    githubUrl: null,
    liveUrl: "https://digitalkreatifpro.com/",
    featured: true,
  },
];
