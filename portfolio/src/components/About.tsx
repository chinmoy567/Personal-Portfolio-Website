import { site } from "@/lib/content";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" heading="About">
      <div className="mx-auto max-w-2xl space-y-5">
        {site.about.map((paragraph, i) => (
          <p key={i} className="text-lg leading-relaxed text-mint/80">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
