import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-28 px-4">
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-14">
        <ScrollReveal>
          <SectionHeading
            label="My Work"
            title="Featured Projects"
            accentWord="Projects"
            description="A selection of web applications and digital products I've built — from creator platforms and e-commerce systems to analytics dashboards and company profiles."
            align="left"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={(i % 4) as 0 | 1 | 2 | 3 | 4}>
              <ProjectCard project={project} className="h-full" />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
