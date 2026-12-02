import { site } from "@/lib/content";
import { SocialIcon, DownloadIcon } from "./Icons";

export function Hero() {
  const visibleSocials = site.social.filter((s) => s.visible && s.showInHero !== false);

  return (
    <section id="hero" className="scroll-mt-16 py-16 md:py-28">
      <div className="mx-auto flex max-w-3xl flex-col-reverse items-center gap-12">
        <div className="flex flex-col items-center">
          <p style={{ "--i": 1 } as React.CSSProperties} className="hero-in font-mono text-sm text-teal">{site.title}</p>
          <h1 style={{ "--i": 2 } as React.CSSProperties} className="hero-in mt-4 text-5xl font-semibold leading-[1.05] text-mint md:text-7xl">
            {site.name}
          </h1>
          <p style={{ "--i": 3 } as React.CSSProperties} className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-mint/80">
            {site.intro}
          </p>

          <div style={{ "--i": 4 } as React.CSSProperties} className="hero-in mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={site.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 font-medium text-ink transition-colors duration-200 hover:bg-teal"
            >
              <DownloadIcon className="h-4 w-4" />
              Download resume
            </a>
            <a
              href="#projects"
              className="rounded-lg border border-mint/20 px-5 py-3 font-medium text-mint transition-colors duration-200 hover:border-teal hover:text-teal"
            >
              See projects
            </a>
          </div>

          <ul style={{ "--i": 5 } as React.CSSProperties} className="hero-in mt-10 flex items-center justify-center gap-5">
            {visibleSocials.map((link) => (
              <li key={link.platform}>
                <a
                  href={link.url}
                  target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="text-mint/60 transition-colors duration-200 hover:text-teal"
                  aria-label={link.platform}
                >
                  <SocialIcon platform={link.platform} className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          style={{ "--i": 0 } as React.CSSProperties}
          src={site.photo.src}
          alt={site.photo.alt}
          width={site.photo.width}
          height={site.photo.height}
          className="hero-in mx-auto aspect-square w-56 rounded-full border-2 border-mint/20 object-cover"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
