import { site } from "@/lib/content";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const sectionComponents: Record<string, React.ComponentType> = {
  hero: Hero,
  about: About,
  projects: Projects,
  education: Education,
  skills: Skills,
  experience: Experience,
  contact: Contact,
};

export default function Home() {
  const visibleSections = site.sectionOrder.filter((s) => s.visible);

  return (
    <>
      <main id="main-content">
        {visibleSections.map((section) => {
          const Component = sectionComponents[section.id];
          if (!Component) return null;
          return <Component key={section.id} />;
        })}
      </main>
      <Footer />
    </>
  );
}
