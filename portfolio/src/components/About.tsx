import { site } from "@/lib/content";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" heading="About Me">
      <div className="max-w-2xl space-y-4">
        {site.about.map((paragraph, i) => (
          <p key={i} className="text-base md:text-lg text-mint/80 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
