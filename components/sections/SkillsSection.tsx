import SectionHeading from "@/components/ui/SectionHeading";
import SkillCard from "@/components/ui/SkillCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { skillCategories } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-28 px-4">
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-14">
        <ScrollReveal>
          <SectionHeading
            label="Tech Stack"
            title="My Technology Ecosystem"
            accentWord="Ecosystem"
            description="Technologies, frameworks, and tools I use to build scalable applications, automate workflows, and create digital solutions."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((category, i) => (
            <ScrollReveal key={category.id} delay={(i % 4) as 0 | 1 | 2 | 3 | 4}>
              <SkillCard category={category} className="h-full" />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
