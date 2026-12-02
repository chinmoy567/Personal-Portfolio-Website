type SectionProps = {
  id: string;
  heading?: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, heading, children, className = "" }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={heading ? headingId : undefined}
      className={`scroll-mt-16 border-t border-mint/10 py-16 md:py-24 ${className}`}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12">
        {heading && (
          <div className="reveal flex flex-col items-center gap-4">
            <h2 id={headingId} className="text-3xl font-semibold text-mint">
              {heading}
            </h2>
            <span aria-hidden="true" className="h-0.5 w-12 rounded-full bg-teal" />
          </div>
        )}
        <div className="reveal w-full">{children}</div>
      </div>
    </section>
  );
}
