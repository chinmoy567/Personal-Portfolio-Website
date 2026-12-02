import { site } from "@/lib/content";
import { Section } from "./Section";

export function Skills() {
  if (site.skills.length === 0) return null;

  return (
    <Section id="skills" heading="Skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {site.skills.map((group) => (
          <div
            key={group.category}
            className="flex flex-col items-center rounded-2xl border border-mint/10 bg-navy/20 p-5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-teal/60"
          >
            <h3 className="font-mono text-sm text-teal">{group.category}</h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-mint/15 px-2.5 py-1 text-sm text-mint"
                  style={{ textAlign: "center", textAlignLast: "center" }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
