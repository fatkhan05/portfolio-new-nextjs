import { ArrowUp, ArrowUpRight } from "lucide-react";
import FooterWordmark from "@/components/interactive/FooterWordmark";
import { socialLinks } from "@/data/social-links";

const sections = [
  { name: "Home",       href: "#home" },
  { name: "About",      href: "#about" },
  { name: "Projects",   href: "#projects" },
  { name: "Skills",     href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact",    href: "#contact" },
];

const socialNames: Record<string, string> = { github: "GitHub", linkedin: "LinkedIn", email: "Email" };

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative z-10 overflow-hidden border-t"
      style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
      role="contentinfo"
    >
      <div className="w-full max-w-6xl mx-auto px-4 pt-16 pb-8 flex flex-col gap-14 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_auto]">
          {/* Brand */}
          <div className="col-span-2 flex items-center gap-3 lg:col-span-1 lg:items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/image/main-loggo.webp" alt="" className="h-9 w-auto object-contain" />
            <div className="flex flex-col gap-0.5">
              <span className="text-base font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
                Fatkhan Akbar
              </span>
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Software Engineer
              </span>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-4">
            <p className="footer-label">Menu</p>
            <ul className="flex flex-col gap-1">
              {sections.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="footer-link inline-flex min-h-8 items-center text-sm">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4">
            <p className="footer-label">Social</p>
            <ul className="flex flex-col gap-1">
              {socialLinks.map((link) => {
                const isEmail = link.href.startsWith("mailto:");
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-label={isEmail ? link.label : `${link.label} (opens in a new tab)`}
                      {...(!isEmail && { target: "_blank", rel: "noopener noreferrer" })}
                      className="footer-link group inline-flex min-h-8 items-center gap-1.5 text-sm"
                    >
                      {socialNames[link.id] ?? link.label}
                      <ArrowUpRight size={14} aria-hidden="true" className="footer-link-icon" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <a href="#home" className="footer-top group inline-flex items-center gap-3 text-sm font-medium">
              <span className="footer-top-circle inline-flex h-11 w-11 items-center justify-center rounded-full" aria-hidden="true">
                <ArrowUp size={16} className="footer-top-icon" />
              </span>
              Back to top
            </a>
          </div>
        </div>

        <FooterWordmark />

        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          &copy; {year} Fatkhan Akbar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
