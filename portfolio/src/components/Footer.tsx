import { site } from "@/lib/content";
import { ArrowUpIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-mint/10 py-8">
      <div className="flex flex-col items-center justify-center gap-4">
        <p className="text-sm text-mint/50">
          &copy; {year} {site.name}
        </p>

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
