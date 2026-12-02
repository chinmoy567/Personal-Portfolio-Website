import { site } from "@/lib/content";
import { Section } from "./Section";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const sorted = [...site.projects].sort((a, b) => a.order - b.order);

  return (
    <Section id="projects" heading="Projects">
      <div className="grid gap-6 lg:grid-cols-2">
        {sorted.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
