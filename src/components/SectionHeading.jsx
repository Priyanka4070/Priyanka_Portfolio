export default function SectionHeading({ eyebrow, heading, description, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p className="label-mono mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-accent/60" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-[1.875rem] sm:text-[2.25rem] font-semibold leading-[1.2] text-navy">
        {heading}
      </h2>
      {description && (
        <p className="mt-4 text-[0.985rem] leading-[1.7] text-ink-muted">{description}</p>
      )}
    </div>
  )
}
