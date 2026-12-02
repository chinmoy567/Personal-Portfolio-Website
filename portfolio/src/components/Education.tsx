import { site } from "@/lib/content";
import { Section } from "./Section";

export function Education() {
  if (site.education.length === 0) return null;

  return (
    <Section id="education" heading="Education">
      <div className="space-y-10">
        {site.education.map((edu, i) => (
          <div key={i} className="grid gap-2 sm:grid-cols-[1fr_auto] sm:gap-8">
            <div>
              <h3 className="text-lg font-medium text-mint">{edu.degree}</h3>
              <p className="mt-1 text-mint/75">{edu.institution}</p>
              {edu.cgpa && (
                <p className="mt-1 font-mono text-sm text-teal">CGPA {edu.cgpa}</p>
              )}
              {edu.highlights && edu.highlights.length > 0 && (
                <ul className="mt-3 space-y-1 text-mint/70">
                  {edu.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
            <p className="font-mono text-sm text-mint/60">{edu.year}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
