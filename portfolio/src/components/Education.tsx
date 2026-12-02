import { site } from "@/lib/content";
import { Section } from "./Section";

export function Education() {
  if (site.education.length === 0) return null;

  return (
    <Section id="education" heading="Education">
      <ol className="mx-auto max-w-3xl divide-y divide-mint/10 border-y border-mint/10">
        {site.education.map((edu, i) => (
          <li
            key={i}
            className="grid gap-1 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8"
          >
            <p className="font-mono text-sm text-teal sm:pt-1">{edu.year}</p>
            <div>
              <h3 className="text-lg font-semibold text-mint">{edu.institution}</h3>
              <p className="mt-1 text-mint/75">{edu.degree}</p>
              {edu.cgpa && (
                <p className="mt-2 font-mono text-sm text-mint/60">CGPA {edu.cgpa}</p>
              )}
              {edu.highlights && edu.highlights.length > 0 && (
                <ul className="mt-3 space-y-1 text-mint/70">
                  {edu.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
