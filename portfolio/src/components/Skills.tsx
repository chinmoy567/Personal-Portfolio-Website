import { site } from "@/lib/content";
import { Section } from "./Section";

export function Skills() {
  if (site.skills.length === 0) return null;

  return (
    <Section id="skills" heading="Skills">
      <dl className="divide-y divide-mint/10">
        {site.skills.map((group) => (
          <div
            key={group.category}
            className="flex flex-col items-center gap-1 py-4 first:pt-0"
          >
            <dt className="text-mint/60">{group.category}</dt>
            <dd className="text-mint">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
