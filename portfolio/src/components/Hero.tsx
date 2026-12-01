import { site } from "@/lib/content";
import { SocialIcon, DownloadIcon } from "./Icons";

export function Hero() {
  const visibleSocials = site.social.filter((s) => s.visible);

  return (
    <section id="hero" className="pt-16 pb-14 md:pt-24 md:pb-20">
      <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
        <div className="shrink-0 mx-auto md:mx-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.photo.src}
            alt={site.photo.alt}
            width={site.photo.width}
            height={site.photo.height}
            className="w-48 h-60 md:w-56 md:h-70 rounded-lg object-cover border-2 border-navy"
            fetchPriority="high"
          />
        </div>

        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-mint leading-tight">
            {site.name}
          </h1>
          <p className="mt-3 text-lg md:text-xl text-teal font-medium">
            {site.title}
          </p>
          <p className="mt-4 text-base md:text-lg text-mint/80 max-w-lg leading-relaxed">
            {site.intro}
          </p>

          <div className="mt-6 flex items-center gap-4 justify-center md:justify-start">
            {visibleSocials.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="text-teal hover:text-mint transition-colors duration-200"
                aria-label={link.platform}
              >
                <SocialIcon platform={link.platform} className="w-6 h-6" />
              </a>
            ))}
          </div>

          <div className="mt-6">
            <a
              href={site.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal text-ink font-medium rounded-md hover:bg-teal/85 transition-colors duration-200"
            >
              <DownloadIcon className="w-4 h-4" />
              Download Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
