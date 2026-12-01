import { site } from "@/lib/content";
import { Section } from "./Section";
import { EmailIcon, CalendarIcon, LinkedInIcon } from "./Icons";

export function Contact() {
  const isBookingPlaceholder = site.bookingUrl.startsWith("TODO");

  return (
    <Section id="contact" heading="Get in Touch">
      <div className="max-w-2xl">
        <p className="text-base md:text-lg text-mint/80 leading-relaxed">
          Have a project in mind, want to discuss an opportunity, or just want to
          connect? Feel free to reach out.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          {!isBookingPlaceholder && (
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-teal text-ink font-medium rounded-md hover:bg-teal/85 transition-colors duration-200"
            >
              <CalendarIcon className="w-5 h-5" />
              Schedule a Meeting
            </a>
          )}
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-teal text-teal font-medium rounded-md hover:bg-teal/10 transition-colors duration-200"
          >
            <EmailIcon className="w-5 h-5" />
            Send Me an Email
          </a>
        </div>

        <p className="mt-4 text-sm text-mint/60">
          {site.email}
        </p>

        <div className="mt-4">
          {site.social
            .filter((s) => s.platform === "LinkedIn" && s.visible)
            .map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-teal hover:text-mint transition-colors duration-200"
              >
                <LinkedInIcon className="w-4 h-4" />
                Connect on LinkedIn
              </a>
            ))}
        </div>
      </div>
    </Section>
  );
}
