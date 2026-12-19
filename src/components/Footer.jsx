import { ArrowUp } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO, getGmailComposeUrl } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon, MailBrandIcon } from './SocialIcons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-navy text-paper/85 overflow-x-clip pb-[env(safe-area-inset-bottom)]">
      {/* Thin navy → muted blue → slate accent bar */}
      <div
        className="h-1 w-full bg-linear-to-r from-navy-soft via-accent to-[#83A6CE]"
        aria-hidden="true"
      />

      {/* Quiet corner glow */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(131,166,206,0.1)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container-editorial relative py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-serif text-[1.5rem] font-semibold text-white tracking-[-0.01em]"
            >
              {PERSONAL_INFO.fullName}
              <span className="text-[#83A6CE]" aria-hidden="true">
                .
              </span>
            </a>
            <p className="mt-3 max-w-[38ch] text-[0.9rem] leading-[1.72] text-paper/72">
              {PERSONAL_INFO.shortTagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#5BA0E8]/30 bg-[#0A66C2]/18 text-[#7CB7F2] hover:text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:-translate-y-0.5 transition-all duration-200"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-white/22 bg-white/8 text-white/90 hover:text-navy hover:bg-white hover:border-white hover:-translate-y-0.5 transition-all duration-200"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={getGmailComposeUrl({ subject: 'Portfolio Inquiry' })}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Compose email in Gmail"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#E06B5C]/30 bg-[#C53929]/18 text-[#F29C91] hover:text-white hover:bg-[#C53929] hover:border-[#C53929] hover:-translate-y-0.5 transition-all duration-200"
              >
                <MailBrandIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#9EB9D8] mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.875rem]">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-paper/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 md:text-right flex flex-col items-start md:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#9EB9D8] mb-2.5">
                Based In
              </p>
              <p className="text-[0.92rem] text-white/90 font-medium">{PERSONAL_INFO.location}</p>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-2 px-4 py-2 text-[0.8125rem] font-medium text-paper bg-white/6 border border-white/20 rounded-full hover:bg-white/14 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[0.8125rem] text-paper/62">
          <p>
            &copy; {CURRENT_YEAR} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p>{PERSONAL_INFO.title}</p>
        </div>
      </div>
    </footer>
  )
}
