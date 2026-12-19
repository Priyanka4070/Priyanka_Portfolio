import { Award, BarChart3, ExternalLink, Eye, ShieldCheck, Terminal } from 'lucide-react'

const CERT_ICONS = {
  Terminal,
  ShieldCheck,
  BarChart3,
  Award,
}

export default function CertificationCard({ certificate, onPreview }) {
  const Icon = CERT_ICONS[certificate.icon] || Award
  const hasMeta = Boolean(certificate.organization || certificate.date)

  return (
    <article className="group relative flex flex-col h-full bg-surface border border-line rounded-md overflow-hidden shadow-[0_14px_34px_-22px_rgba(21,34,56,0.2)] transition-all duration-300 hover:border-accent/45 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-24px_rgba(21,34,56,0.28)]">
      {/* Top navy → muted blue → slate accent bar */}
      <div
        className="h-1 w-full bg-linear-to-r from-navy via-accent to-[#83A6CE]"
        aria-hidden="true"
      />

      {/* Matted certificate preview plate */}
      <button
        type="button"
        onClick={() => onPreview(certificate)}
        className="relative block w-full bg-paper-alt/90 p-4 border-b border-line text-left cursor-pointer focus-visible:-outline-offset-2"
        aria-label={`Preview ${certificate.title}`}
      >
        <div className="relative aspect-16/11 w-full overflow-hidden rounded-sm border border-line-strong/80 bg-white shadow-[0_6px_16px_-12px_rgba(21,34,56,0.22)]">
          <img
            src={certificate.image}
            alt={certificate.imageAlt || certificate.title}
            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            loading="lazy"
            decoding="async"
          />
          <span
            className="pointer-events-none absolute inset-0 bg-navy/0 group-hover:bg-navy/32 transition-colors duration-300 flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface text-navy text-[0.78rem] font-medium shadow-md">
              <Eye className="w-3.5 h-3.5 text-accent" strokeWidth={1.85} />
              <span>Preview</span>
            </span>
          </span>
        </div>
      </button>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <span className="inline-flex items-center gap-2 text-[0.72rem] font-mono uppercase tracking-widest text-accent">
            <span
              className="w-6 h-6 rounded-sm bg-paper-alt border border-line-strong/80 inline-flex items-center justify-center text-accent shrink-0 transition-colors duration-200 group-hover:bg-navy group-hover:text-paper group-hover:border-navy"
              aria-hidden="true"
            >
              <Icon className="w-3.5 h-3.5" strokeWidth={1.8} />
            </span>
            <span>{certificate.category || 'Credential'}</span>
          </span>

          {certificate.index && (
            <span className="font-mono text-[0.72rem] tracking-widest text-ink-muted/75">
              {certificate.index}
            </span>
          )}
        </div>

        <h3 className="font-serif text-[1.28rem] font-semibold text-navy leading-tight">
          {certificate.title}
        </h3>

        {hasMeta && (
          <p className="mt-1.5 font-mono text-[0.76rem] text-ink-muted">
            {[certificate.organization, certificate.date].filter(Boolean).join(' · ')}
          </p>
        )}

        <p className="mt-3 text-[0.885rem] leading-[1.72] text-ink-muted flex-1">
          {certificate.description}
        </p>

        <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onPreview(certificate)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm text-[0.82rem] font-medium text-navy bg-paper border border-line-strong/80 transition-colors duration-200 hover:bg-navy hover:text-paper hover:border-navy cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span>View Certificate</span>
          </button>

          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[0.82rem] font-medium text-accent hover:text-accent-hover transition-colors"
            >
              <span>Verify</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
