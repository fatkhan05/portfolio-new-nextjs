import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import InteractiveLayer from "@/components/interactive/InteractiveLayer";

export default function Home() {
  return (
    <>
      <InteractiveLayer />
      <AnimatedNavFramer />

      <main id="main-content" className="relative z-10 flex-1">
        <HeroSection />

        {/* Divider */}
        <div
          className="w-full max-w-6xl mx-auto px-4"
          aria-hidden="true"
        >
          <div className="h-px w-full" style={{ background: "var(--border)" }} />
        </div>

        <AboutSection />

        <div
          className="w-full max-w-6xl mx-auto px-4"
          aria-hidden="true"
        >
          <div className="h-px w-full" style={{ background: "var(--border)" }} />
        </div>

        <ProjectsSection />

        <div
          className="w-full max-w-6xl mx-auto px-4"
          aria-hidden="true"
        >
          <div className="h-px w-full" style={{ background: "var(--border)" }} />
        </div>

        <SkillsSection />

        <div
          className="w-full max-w-6xl mx-auto px-4"
          aria-hidden="true"
        >
          <div className="h-px w-full" style={{ background: "var(--border)" }} />
        </div>

        <ExperienceSection />

        <div
          className="w-full max-w-6xl mx-auto px-4"
          aria-hidden="true"
        >
          <div className="h-px w-full" style={{ background: "var(--border)" }} />
        </div>

        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
