import { useEffect } from 'react'
import { ExternalLink, FileText, X } from 'lucide-react'

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [certificate, onClose])

  if (!certificate) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92dvh] overflow-y-auto bg-surface border border-line-strong rounded-sm shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 border-b border-line flex items-start justify-between gap-4">
          <div>
            {(certificate.organization || certificate.date || certificate.category) && (
              <p className="font-mono text-[0.72rem] uppercase tracking-widest text-accent">
                {[certificate.category, certificate.organization, certificate.date]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
            <h3
              id="certificate-modal-title"
              className="mt-1 text-[1.25rem] sm:text-[1.4rem] font-semibold text-navy"
            >
              {certificate.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-line text-ink-muted hover:text-navy hover:bg-paper-alt transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-6 bg-paper-alt">
          <div className="border border-line bg-surface p-2">
            <img
              src={certificate.image}
              alt={certificate.imageAlt || certificate.title}
              className="w-full h-auto block"
            />
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[0.875rem] text-ink-muted">{certificate.description}</p>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {certificate.pdfUrl && (
              <a
                href={certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[0.84rem] font-medium bg-paper text-navy border border-line-strong rounded-sm hover:border-navy hover:bg-paper-alt transition-colors whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Open PDF</span>
              </a>
            )}
            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[0.84rem] font-medium bg-navy text-paper rounded-sm hover:bg-navy-soft transition-colors whitespace-nowrap"
              >
                <span>Verify</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
