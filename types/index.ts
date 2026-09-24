// ─── Navigation ──────────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
}

// ─── Projects ─────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string | null;
  tags: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
}

// ─── Skills ───────────────────────────────────────────────────────────────────
export interface SkillItem {
  name: string;
  icon?: string; // optional icon key
}

export interface SkillCategory {
  id: string;
  label: string;
  subtitle?: string;
  color: "cyan" | "blue" | "purple" | "green";
  skills: SkillItem[];
}

// ─── Experience ───────────────────────────────────────────────────────────────
export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  period: string;
  location?: string;
  tags: string[];
  responsibilities: string[];
  achievement?: string;
}

// ─── Social Links ─────────────────────────────────────────────────────────────
export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail" | "globe";
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// ─── Stats ────────────────────────────────────────────────────────────────────
export interface StatItem {
  value: string;
  label: string;
}
