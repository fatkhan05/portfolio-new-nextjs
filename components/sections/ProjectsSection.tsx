import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProjectStack from "@/components/interactive/ProjectStack";
import ProjectArchive from "@/components/interactive/ProjectArchive";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-28 px-4">
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-14">
        <ScrollReveal>
          <SectionHeading
            label="My Work"
            title="Featured Projects"
            accentWord="Projects"
            description="Web applications I've built for cinema ticketing, e-commerce, business analytics, and company profiles."
            align="left"
          />
        </ScrollReveal>

        {featured.length > 0 && <ProjectStack projects={featured} />}
        {more.length > 0 && <ProjectArchive projects={more} startIndex={featured.length} />}
      </div>
    </section>
  );
}
