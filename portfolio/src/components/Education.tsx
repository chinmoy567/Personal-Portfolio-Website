import { site } from "@/lib/content";
import { Section } from "./Section";

export function Education() {
  if (site.education.length === 0) return null;

  return (
    <Section id="education" heading="Education">
      <ol className="max-w-3xl space-y-8">
        {site.education.map((edu, i) => (
          <li key={i} className="border-l border-navy pl-5">
            <h3 className="text-lg font-semibold text-mint">{edu.institution}</h3>
            <p className="mt-1 text-mint/80">{edu.degree}</p>
            <p className="mt-1 text-sm text-mint/60">{edu.year}</p>
            {edu.cgpa && (
              <p className="mt-1 text-sm text-mint/60">CGPA: {edu.cgpa}</p>
            )}
            {edu.highlights && edu.highlights.length > 0 && (
              <ul className="mt-3 space-y-1 text-mint/70">
                {edu.highlights.map((h, j) => (
                  <li key={j}>{h}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
