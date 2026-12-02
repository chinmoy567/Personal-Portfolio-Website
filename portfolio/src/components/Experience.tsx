import { site } from "@/lib/content";
import { Section } from "./Section";
import { ExternalLinkIcon } from "./Icons";

export function Experience() {
  if (site.experience.length === 0) return null;

  return (
    <Section id="experience" heading="Experience">
      <div className="space-y-12">
        {site.experience.map((exp, i) => (
          <div key={i} className="grid gap-2 sm:grid-cols-[1fr_auto] sm:gap-8">
            <div>
              <h3 className="text-lg font-medium text-mint">{exp.role}</h3>
              <p className="mt-1 text-mint/75">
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
              <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed text-mint/75 marker:text-teal">
                {exp.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </div>
            <p className="font-mono text-sm text-mint/60">
              {exp.start} – {exp.end}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
