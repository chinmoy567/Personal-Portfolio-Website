import { site } from "@/lib/content";
import { Section } from "./Section";
import { CalendarIcon, EmailIcon, SocialIcon } from "./Icons";

const primary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-mint px-5 py-3 font-medium text-ink transition-colors duration-200 hover:bg-teal";
const secondary =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-mint/20 px-5 py-3 font-medium text-mint transition-colors duration-200 hover:border-teal hover:text-teal";

export function Contact() {
  const hasBooking = !site.bookingUrl.startsWith("TODO");
  const bookingHref = hasBooking
    ? site.bookingUrl
    : `mailto:${site.email}?subject=${encodeURIComponent("Meeting request")}`;
  const links = site.social.filter((s) => s.visible && !s.url.startsWith("mailto:"));

  return (
    <Section id="contact" heading="Contact">
      <div className="flex flex-col items-center">
        <p className="max-w-xl text-lg leading-relaxed text-mint/80">
          Book a time to talk, or send me an email.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={bookingHref}
            {...(hasBooking ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={primary}
          >
            <CalendarIcon className="h-4 w-4" />
            Book a schedule
          </a>
          <a href={`mailto:${site.email}`} className={secondary}>
            <EmailIcon className="h-4 w-4" />
            Mail me
          </a>
        </div>

        <p className="mt-6 font-mono text-sm text-mint/60">{site.email}</p>

        <ul className="mt-12 flex max-w-xl flex-wrap justify-center gap-3 border-t border-mint/10 pt-10">
          {links.map((link) => (
            <li key={link.platform} style={{ textAlign: "center", textAlignLast: "center" }}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-mint/15 px-4 py-2 text-sm text-mint transition-colors duration-200 hover:border-teal hover:text-teal"
              >
                <SocialIcon platform={link.platform} className="h-4 w-4" />
                {link.platform}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
