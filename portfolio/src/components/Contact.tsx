import { site } from "@/lib/content";
import { Section } from "./Section";
import { CalendarIcon, LinkedInIcon } from "./Icons";

export function Contact() {
  const isBookingPlaceholder = site.bookingUrl.startsWith("TODO");
  const linkedin = site.social.find((s) => s.platform === "LinkedIn" && s.visible);

  return (
    <Section id="contact" heading="Contact">
      <p className="mx-auto max-w-xl text-lg leading-relaxed text-mint/80">
        The quickest way to reach me is email.
      </p>
      <a
        href={`mailto:${site.email}`}
        className="mt-4 inline-block break-all text-2xl font-medium text-mint underline decoration-teal decoration-2 underline-offset-8 transition-colors duration-200 hover:text-teal md:text-4xl"
      >
        {site.email}
      </a>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {!isBookingPlaceholder && (
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 font-medium text-ink transition-colors duration-200 hover:bg-teal"
          >
            <CalendarIcon className="h-4 w-4" />
            Book a call
          </a>
        )}
        {linkedin && (
          <a
            href={linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-mint/20 px-5 py-3 font-medium text-mint transition-colors duration-200 hover:border-teal hover:text-teal"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
        )}
      </div>
    </Section>
  );
}
