import { site } from "@/lib/content";
import { Section } from "./Section";
import { ExternalLinkIcon } from "./Icons";

export function Experience() {
  if (site.experience.length === 0) return null;

  return (
    <Section id="experience" heading="Experience">
      <div className="space-y-8">
        {site.experience.map((exp, i) => (
          <div key={i} className="border-l-2 border-teal pl-5">
            <h3 className="text-lg font-semibold text-mint">{exp.role}</h3>
            <p className="mt-1 text-sm text-teal">
              {exp.company}
              {exp.url && (
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 ml-2 hover:text-mint transition-colors duration-200"
                >
                  <ExternalLinkIcon className="w-3 h-3" />
                </a>
              )}
            </p>
            <p className="text-sm text-mint/60">
              {exp.start} — {exp.end}
            </p>
            <ul className="mt-2 space-y-1">
              {exp.bullets.map((bullet, j) => (
                <li key={j} className="text-sm text-mint/70 leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
