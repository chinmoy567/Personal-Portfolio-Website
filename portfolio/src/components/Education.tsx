import { site } from "@/lib/content";
import { Section } from "./Section";

export function Education() {
  if (site.education.length === 0) return null;

  return (
    <Section id="education" heading="Education">
      <div className="mx-auto flex max-w-2xl flex-col gap-4">
        {site.education.map((edu, i) => (
          <article
            key={i}
            className="flex flex-col items-center rounded-2xl border border-mint/10 bg-navy/20 p-6"
          >
            <p className="rounded-lg border border-mint/15 px-3 py-1 font-mono text-sm text-teal">
              {edu.year}
            </p>
            <h3 className="mt-4 text-xl font-semibold text-mint">{edu.degree}</h3>
            <p className="mt-2 text-mint/75">{edu.institution}</p>
            {edu.cgpa && (
              <p className="mt-3 font-mono text-sm text-mint/60">CGPA {edu.cgpa}</p>
            )}
            {edu.highlights && edu.highlights.length > 0 && (
              <ul className="mt-4 space-y-1 text-mint/70">
                {edu.highlights.map((h, j) => (
                  <li key={j}>{h}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
