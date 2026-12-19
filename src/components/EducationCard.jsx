import { Award, BookOpen, Building2, Calendar, Clock, GraduationCap, MapPin } from 'lucide-react'

export default function EducationCard({ item }) {
  const isUniversity = Boolean(item.logo || item.scoreScale)
  const SecondaryIcon = isUniversity ? Clock : BookOpen

  return (
    <article className="relative pl-9 sm:pl-14">
      {/* Deep Navy timeline medallion */}
      <span
        className={`absolute left-0 top-5 w-7 h-7 sm:w-8 sm:h-8 rounded-full ring-4 ring-paper-alt flex items-center justify-center shadow-[0_6px_14px_-6px_rgba(21,34,56,0.5)] ${
          isUniversity ? 'bg-navy text-paper' : 'bg-surface border border-accent/60 text-accent'
        }`}
        aria-hidden="true"
      >
        {isUniversity ? (
          <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.75} />
        ) : (
          <BookOpen className="w-3.5 h-3.5" strokeWidth={1.8} />
        )}
      </span>

      <div className="group relative overflow-hidden bg-surface border border-line rounded-md shadow-[0_14px_34px_-22px_rgba(21,34,56,0.22)] transition-colors duration-200 hover:border-accent/45">
        {/* Top navy → muted blue → slate accent bar */}
        <div
          className={`h-1 w-full ${
            isUniversity
              ? 'bg-linear-to-r from-navy via-accent to-[#83A6CE]'
              : 'bg-linear-to-r from-accent via-[#6E93BD] to-line-strong'
          }`}
          aria-hidden="true"
        />

        <div className="p-5 sm:p-7">
          <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="min-w-0">
              {item.level && <p className="label-mono mb-2">{item.level}</p>}
              <h3
                className={`font-semibold text-navy leading-[1.22] ${
                  isUniversity ? 'text-[1.35rem] sm:text-[1.6rem]' : 'text-[1.22rem] sm:text-[1.38rem]'
                }`}
              >
                {item.degree}
              </h3>
              {item.specialization && (
                <p className="mt-1 text-[0.98rem] font-medium text-accent">
                  {item.specialization}
                </p>
              )}
            </div>

            {item.logo && (
              <div className="self-start shrink-0 w-24 h-18 sm:w-28 sm:h-20 p-2.5 bg-paper border border-line-strong/80 rounded-md shadow-[0_6px_16px_-12px_rgba(21,34,56,0.2)] flex items-center justify-center transition-colors duration-200 group-hover:border-accent/45">
                <img
                  src={item.logo}
                  alt={item.logoAlt || `${item.institution} logo`}
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}
          </div>

          {/* Highlighted academic metrics strip */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-paper border border-line rounded-sm px-4 py-3 flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-sm bg-surface border border-line-strong/80 inline-flex items-center justify-center text-accent shrink-0"
                aria-hidden="true"
              >
                <Calendar className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted">
                  {item.durationLabel || 'Duration'}
                </p>
                <p className="text-[0.94rem] font-semibold text-navy leading-tight mt-0.5">
                  {item.duration}
                </p>
              </div>
            </div>

            <div className="bg-paper border border-line rounded-sm px-4 py-3 flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-sm bg-surface border border-line-strong/80 inline-flex items-center justify-center text-accent shrink-0"
                aria-hidden="true"
              >
                <SecondaryIcon className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted">
                  {item.secondaryLabel || 'Program'}
                </p>
                <p className="text-[0.94rem] font-semibold text-navy leading-tight mt-0.5">
                  {item.secondaryValue || item.programLength || item.graduationYear}
                </p>
              </div>
            </div>

            {item.score && (
              <div className="bg-navy text-paper border border-navy-soft rounded-sm px-4 py-3 flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-sm bg-white/10 border border-white/15 inline-flex items-center justify-center text-[#9EB9D8] shrink-0"
                  aria-hidden="true"
                >
                  <Award className="w-4 h-4" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#9EB9D8]">
                    {item.scoreLabel || 'CGPA'}
                  </p>
                  <p className="text-[0.98rem] font-semibold text-white leading-tight mt-0.5">
                    {item.score}
                    {item.scoreScale && (
                      <span className="text-[0.78rem] font-normal text-paper/70">
                        {' '}
                        / {item.scoreScale}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Institution details */}
          <div className="mt-5 pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[0.9375rem]">
            <p className="inline-flex items-center gap-2 font-medium text-navy">
              <Building2 className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{item.institution}</span>
            </p>
            <p className="inline-flex items-center gap-1.5 text-ink-muted text-[0.875rem] shrink-0">
              <MapPin className="w-3.5 h-3.5 text-accent/85 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{item.location}</span>
            </p>
          </div>

          {item.description && (
            <p className="mt-4 text-[0.94rem] leading-[1.78] text-ink-muted max-w-[65ch]">
              {item.description}
            </p>
          )}

          {item.coursework && item.coursework.length > 0 && (
            <div className="mt-5 pt-4 border-t border-line/80 flex flex-wrap items-center gap-2">
              <span className="text-[0.75rem] font-mono uppercase tracking-[0.08em] text-ink-muted mr-1">
                Focus:
              </span>
              {item.coursework.map((entry, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-[0.8125rem] text-navy bg-paper border border-line rounded-sm"
                >
                  {entry}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
