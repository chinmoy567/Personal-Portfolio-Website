import { site } from "@/lib/content";
import { Section } from "./Section";

export function Education() {
  if (site.education.length === 0) return null;

  return (
    <Section id="education" heading="Education">
      <ol className="mx-auto max-w-2xl space-y-6 text-left edu-list">
        {site.education.map((edu, i) => (
          <li key={i} className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy text-mint"
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 9l10-5 10 5-10 5L2 9z" />
                <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
              </svg>
            </span>
            <div className="min-w-0">
              <h3 className="text-base text-mint">
                {edu.degree} at <span className="font-semibold">{edu.institution}</span>
              </h3>
              <p className="mt-1 text-sm text-mint/60">
                {edu.year}
                {edu.cgpa && ` · CGPA ${edu.cgpa}`}
              </p>
              {edu.highlights && edu.highlights.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm text-mint/70">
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
