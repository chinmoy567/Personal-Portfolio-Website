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
      <div className="grid gap-8 md:grid-cols-[220px_1fr] md:gap-12">
        {heading && (
          <h2 id={headingId} className="text-2xl font-semibold text-mint md:pt-1">
            {heading}
          </h2>
        )}
        <div>{children}</div>
      </div>
    </section>
  );
}
