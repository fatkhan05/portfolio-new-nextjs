import SectionHeading from "@/components/ui/SectionHeading";
import ExperienceCard from "@/components/ui/ExperienceCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { experiences } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-28 px-4">
      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col gap-14">
        <ScrollReveal>
          <SectionHeading
            label="Career"
            title="Work Experience"
            accentWord="Experience"
            description="My professional journey — building and shipping real-world applications and systems."
          />
        </ScrollReveal>

        <div className="flex flex-col">
          {experiences.map((exp, idx) => (
            <ScrollReveal key={exp.id} delay={((idx + 1) % 4) as 0 | 1 | 2 | 3 | 4}>
              <ExperienceCard item={exp} isLast={idx === experiences.length - 1} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
