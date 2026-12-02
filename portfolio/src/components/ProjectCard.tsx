import type { Project } from "@/lib/schema";
import { GitHubIcon, ExternalLinkIcon } from "./Icons";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasImage = !project.image.src.includes("placeholder");

  return (
    <article className="flex flex-col items-center rounded-2xl border border-mint/10 bg-navy/20 p-6 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-teal/60">
      {hasImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          loading="lazy"
          className="mb-6 aspect-[16/10] w-full rounded-lg object-cover"
        />
      ) : (
        <p className="mb-6 font-mono text-sm text-teal">
          {String(index + 1).padStart(2, "0")}
        </p>
      )}
      <h3 className="text-xl font-semibold leading-snug text-mint">{project.title}</h3>
      <p className="mt-3 leading-relaxed text-mint/75">{project.description}</p>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-sm text-teal">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="mt-auto flex items-center justify-center gap-6 pt-6 text-sm">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-mint transition-colors duration-200 hover:text-teal"
        >
          <GitHubIcon className="h-4 w-4" />
          Source
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-mint transition-colors duration-200 hover:text-teal"
          >
            <ExternalLinkIcon className="h-4 w-4" />
            Live demo
          </a>
        )}
      </div>
    </article>
  );
}
