import { site } from "@/lib/content";
import { MobileMenu } from "./MobileMenu";

const labels: Record<string, string> = {
  about: "About",
  projects: "Projects",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  contact: "Contact",
};

export function Header() {
  const links = site.sectionOrder.filter((s) => s.visible && labels[s.id]);

  const menuItems = links
    .filter((l) => l.id !== "contact")
    .map((l) => ({ id: l.id, label: labels[l.id] }));

  return (
    <header className="sticky top-0 z-40 border-b border-mint/10 bg-ink/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-[1100px] items-center justify-center gap-3 px-4 sm:gap-8 sm:px-6">
        <a href="#hero" className="font-medium text-mint transition-colors duration-200 hover:text-teal">
          {site.name}
        </a>
        <nav aria-label="Sections">
          <ul className="flex items-center gap-1 sm:gap-2">
            {links.map((l) => (
              <li key={l.id} className={l.id === "contact" ? "" : "hidden md:block"}>
                <a
                  href={`#${l.id}`}
                  className={
                    l.id === "contact"
                      ? "rounded-lg bg-mint px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-teal"
                      : "rounded-lg px-3 py-2 text-sm text-mint/70 transition-colors duration-200 hover:text-mint"
                  }
                >
                  {labels[l.id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu items={menuItems} />
      </div>
    </header>
  );
}
