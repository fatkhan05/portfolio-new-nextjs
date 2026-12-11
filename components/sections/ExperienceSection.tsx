import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ExperienceTimeline from "@/components/interactive/ExperienceTimeline";
import { experiences } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-28 px-4">
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-14">
        <ScrollReveal>
          <SectionHeading
            label="Career"
            title="Work Experience"
            accentWord="Experience"
            description="Where I've worked and what I built there."
            align="left"
          />
        </ScrollReveal>

        <ExperienceTimeline items={experiences} />
      </div>
    </section>
  );
}
