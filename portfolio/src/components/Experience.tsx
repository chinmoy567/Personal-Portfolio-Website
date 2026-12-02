import { site } from "@/lib/content";
import { Section } from "./Section";
import { ExternalLinkIcon } from "./Icons";

export function Experience() {
  if (site.experience.length === 0) return null;

  return (
    <Section id="experience" heading="Experience">
      <div className="mx-auto flex max-w-2xl flex-col gap-4">
        {site.experience.map((exp, i) => (
          <article
            key={i}
            className="flex flex-col items-center rounded-2xl border border-mint/10 bg-navy/20 p-6"
          >
            <p className="rounded-lg border border-mint/15 px-3 py-1 font-mono text-sm text-teal">
              {exp.start} – {exp.end}
            </p>
            <h3 className="mt-4 text-xl font-semibold text-mint">{exp.role}</h3>
            <p className="mt-2 text-mint/75">
              {exp.company}
              {exp.url && (
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${exp.company} website`}
                  className="ml-2 inline-flex text-teal transition-colors duration-200 hover:text-mint"
                >
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </p>
            <ul className="mt-5 space-y-3 border-t border-mint/10 pt-5 leading-relaxed text-mint/75">
              {exp.bullets.map((bullet, j) => (
                <li key={j}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
