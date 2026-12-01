import { site } from "@/lib/content";
import { Section } from "./Section";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const sorted = [...site.projects].sort((a, b) => a.order - b.order);

  return (
    <Section id="projects" heading="Selected Projects">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sorted.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
