import SocialLinks from "@/components/ui/SocialLinks";
import { socialLinks } from "@/data/social-links";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t"
      style={{
        background: "var(--bg-secondary)",
        borderColor: "var(--border)",
      }}
      role="contentinfo"
    >
      <div className="w-full max-w-6xl mx-auto px-4 py-8">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/image/main-loggo.webp"
              alt="Fatkhan Akbar Logo"
              className="h-8 w-auto object-contain"
            />
            <div className="flex flex-col items-start gap-0.5">
              <span
                className="text-base font-bold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                Fatkhan Akbar
              </span>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                Software Engineer
              </span>
            </div>
          </div>

          {/* Social */}
          <SocialLinks links={socialLinks} size="sm" />
        </div>

        {/* Divider */}
        <div
          className="my-6 h-px w-full"
          style={{ background: "var(--border)" }}
          aria-hidden="true"
        />

        {/* Copyright */}
        <p
          className="text-center text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          &copy; {year} Fatkhan Akbar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
