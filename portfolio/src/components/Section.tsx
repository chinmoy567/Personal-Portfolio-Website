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
      className={`py-14 md:py-20 ${className}`}
    >
      {heading && (
        <h2
          id={headingId}
          className="text-2xl md:text-3xl font-semibold text-mint mb-10 md:mb-14"
        >
          {heading}
        </h2>
      )}
      {children}
    </section>
  );
}
