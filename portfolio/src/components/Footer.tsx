import { site } from "@/lib/content";
import { SocialIcon, ArrowUpIcon } from "./Icons";

export function Footer() {
  const visibleSocials = site.social.filter((s) => s.visible);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy py-8 mt-14 md:mt-20">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-mint/50">
          &copy; {year} {site.name}
        </p>

        <div className="flex items-center gap-4">
          {visibleSocials.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target={link.url.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="text-mint/50 hover:text-teal transition-colors duration-200"
              aria-label={link.platform}
            >
              <SocialIcon platform={link.platform} className="w-5 h-5" />
            </a>
          ))}
        </div>

        <a
          href="#hero"
          className="inline-flex items-center gap-1 text-sm text-mint/50 hover:text-teal transition-colors duration-200"
        >
          Back to top
          <ArrowUpIcon className="w-3 h-3" />
        </a>
      </div>
    </footer>
  );
}
