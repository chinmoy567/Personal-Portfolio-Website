import { site } from "@/lib/content";
import { Section } from "./Section";

export function Education() {
  if (site.education.length === 0) return null;

  return (
    <Section id="education" heading="Education & Qualifications">
      <div className="space-y-6">
        {site.education.map((edu, i) => (
          <div key={i} className="border-l-2 border-teal pl-5">
            <h3 className="text-lg font-semibold text-mint">{edu.degree}</h3>
            <p className="mt-1 text-sm text-teal">{edu.institution}</p>
            <p className="text-sm text-mint/60">{edu.year}</p>
            {edu.cgpa && (
              <p className="text-sm text-mint/60">CGPA: {edu.cgpa}</p>
            )}
            {edu.highlights && edu.highlights.length > 0 && (
              <ul className="mt-2 space-y-1">
                {edu.highlights.map((h, j) => (
                  <li key={j} className="text-sm text-mint/70">
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
