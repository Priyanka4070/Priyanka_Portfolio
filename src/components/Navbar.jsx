import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData'

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleNavClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-paper/95 backdrop-blur-sm border-line-strong/80'
          : 'bg-paper border-line'
      }`}
    >
      <div className="container-editorial h-16 sm:h-17 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="font-serif text-[1.15rem] sm:text-[1.225rem] font-semibold text-navy tracking-[-0.01em] whitespace-nowrap shrink-0 hover:text-accent transition-colors"
        >
          {PERSONAL_INFO.fullName}
          <span className="text-accent" aria-hidden="true">
            .
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative py-1 text-[0.875rem] font-medium transition-colors whitespace-nowrap ${
                      isActive ? 'text-navy' : 'text-ink-muted hover:text-navy'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-line-strong text-navy hover:bg-paper-alt transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-line bg-paper"
        >
          <div className="container-editorial py-5 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'true' : undefined}
                  className={`min-h-11 py-2.5 px-2 text-[0.95rem] border-b border-line/70 flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-navy font-semibold'
                      : 'text-ink-muted hover:text-navy font-medium'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </a>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
