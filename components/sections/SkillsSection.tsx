import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SkillIndex from "@/components/interactive/SkillIndex";
import { skillCategories } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-28 px-4">
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-12">
        <ScrollReveal>
          <SectionHeading
            label="Tech Stack"
            title="Skills & Tools"
            accentWord="Tools"
            description="The languages, frameworks, and tools I use to build web applications, APIs, and workflow automation."
            align="left"
          />
        </ScrollReveal>

        <SkillIndex categories={skillCategories} />
      </div>
    </section>
  );
}
