import type { Project } from "@/lib/schema";
import { GitHubIcon, ExternalLinkIcon } from "./Icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-navy/40 border border-navy rounded-lg overflow-hidden hover:-translate-y-1 transition-transform duration-200">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        loading="lazy"
        className="w-full aspect-[16/10] object-cover"
      />
      <div className="p-5">
        <h3 className="text-lg font-semibold text-mint">{project.title}</h3>
        <p className="mt-2 text-sm text-mint/70 leading-relaxed">
          {project.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 text-xs rounded bg-ink/60 text-teal border border-navy"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-teal hover:text-mint transition-colors duration-200"
          >
            <GitHubIcon className="w-4 h-4" />
            View source on GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-teal hover:text-mint transition-colors duration-200"
            >
              <ExternalLinkIcon className="w-4 h-4" />
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
