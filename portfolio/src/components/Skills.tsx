import { site } from "@/lib/content";
import { Section } from "./Section";

export function Skills() {
  if (site.skills.length === 0) return null;

  return (
    <Section id="skills" heading="Technical Skills">
      <div className="space-y-6">
        {site.skills.map((group) => (
          <div key={group.category}>
            <h3 className="text-base font-medium text-teal mb-2">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 text-sm rounded bg-navy/50 text-mint/85 border border-navy"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
