import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PERSONAL_INFO, getGmailComposeUrl } from '../data/portfolioData'
import ResumeLink from '../components/ResumeLink'
import { GitHubIcon, LinkedInIcon, MailBrandIcon } from '../components/SocialIcons'

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

function TypewriterName({ text }) {
  const prefersReducedMotion = useReducedMotion()
  const [charCount, setCharCount] = useState(prefersReducedMotion ? text.length : 1)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return undefined

    let timerId
    if (!isDeleting && charCount < text.length) {
      timerId = window.setTimeout(() => {
        setCharCount((prev) => prev + 1)
      }, 115)
    } else if (!isDeleting && charCount === text.length) {
      timerId = window.setTimeout(() => {
        setIsDeleting(true)
      }, 2600)
    } else if (isDeleting && charCount > 0) {
      timerId = window.setTimeout(() => {
        setCharCount((prev) => prev - 1)
      }, 55)
    } else {
      timerId = window.setTimeout(() => {
        setIsDeleting(false)
        setCharCount(1)
      }, 350)
    }

    return () => window.clearTimeout(timerId)
  }, [charCount, isDeleting, prefersReducedMotion, text.length])

  if (prefersReducedMotion) {
    return <span>{text}</span>
  }

  return (
    <span className="relative inline-block" aria-hidden="true">
      {/* Reserve exact final width/height so surrounding layout never shifts */}
      <span className="invisible select-none">{text}</span>
      <span className="absolute left-0 top-0 whitespace-nowrap">
        {text.slice(0, charCount)}
        <motion.span
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
          className="inline-block w-0.5 h-[0.8em] ml-0.5 bg-accent align-baseline translate-y-[0.06em]"
        />
      </span>
    </span>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-10 lg:pb-14 bg-paper overflow-x-clip"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={fadeUp.transition}
            className="relative z-10 lg:col-span-7 order-2 lg:order-1"
          >
            <p className="font-mono text-[0.78rem] tracking-[0.12em] uppercase text-accent mb-3">
              {PERSONAL_INFO.greeting}
            </p>

            <h1
              aria-label={PERSONAL_INFO.fullName}
              className="text-[1.95rem] min-[375px]:text-[2.25rem] sm:text-[3.15rem] lg:text-[3.5rem] font-semibold leading-[1.08] text-navy"
            >
              <TypewriterName text={PERSONAL_INFO.fullName} />
            </h1>

            <p className="mt-3 text-[1.02rem] sm:text-[1.15rem] font-medium text-ink/85 leading-[1.45]">
              {PERSONAL_INFO.title}
            </p>

            <p className="mt-5 max-w-[58ch] text-[0.965rem] sm:text-[1rem] leading-[1.75] text-ink-muted">
              {PERSONAL_INFO.heroIntro}
            </p>

            <div className="mt-7 flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-11 text-[0.875rem] font-medium bg-navy text-paper border border-navy rounded-sm hover:bg-navy-soft transition-colors duration-200 whitespace-nowrap"
              >
                <span>View My Work</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <ResumeLink variant="outline" label="Download Resume" className="min-h-11" />
            </div>

            <div className="mt-7 pt-5 border-t border-line flex flex-wrap items-center gap-3 text-[0.84rem]">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-surface border border-line-strong/85 text-navy font-medium shadow-[0_4px_12px_-10px_rgba(21,34,56,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2]/50 hover:shadow-[0_10px_20px_-14px_rgba(10,102,194,0.45)]"
              >
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-[#EAF2FA] text-[#0A66C2] transition-colors duration-200 group-hover:bg-[#0A66C2] group-hover:text-white"
                  aria-hidden="true"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                </span>
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-surface border border-line-strong/85 text-navy font-medium shadow-[0_4px_12px_-10px_rgba(21,34,56,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#24292F]/50 hover:shadow-[0_10px_20px_-14px_rgba(36,41,47,0.45)]"
              >
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-[#EEF0F3] text-[#24292F] transition-colors duration-200 group-hover:bg-[#24292F] group-hover:text-white"
                  aria-hidden="true"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                </span>
                <span>GitHub</span>
              </a>

              <a
                href={getGmailComposeUrl({ subject: 'Portfolio Inquiry' })}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Compose email to ${PERSONAL_INFO.email} in Gmail`}
                title={`Send email to ${PERSONAL_INFO.email}`}
                className="group inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-surface border border-line-strong/85 text-navy font-medium shadow-[0_4px_12px_-10px_rgba(21,34,56,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C53929]/50 hover:shadow-[0_10px_20px_-14px_rgba(197,57,41,0.45)]"
              >
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-[#FCEEEB] text-[#C53929] transition-colors duration-200 group-hover:bg-[#C53929] group-hover:text-white"
                  aria-hidden="true"
                >
                  <MailBrandIcon className="w-3.5 h-3.5" />
                </span>
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="group relative w-full max-w-56 min-[380px]:max-w-68 sm:max-w-80 lg:max-w-88 aspect-square mx-auto lg:mx-0">
              {/* Soft tinted radial aura behind the colored circular frame */}
              <div
                className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(53,92,138,0.2)_0%,rgba(21,34,56,0.06)_52%,transparent_74%)]"
                aria-hidden="true"
              />

              {/* Concentric subtle outer hairline ring */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-full border border-accent/25 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                aria-hidden="true"
              />

              {/* Stylish deep navy → muted blue → slate blue colored ring */}
              <div className="relative h-full w-full p-[3.5px] rounded-full bg-linear-to-tr from-navy via-accent to-[#83A6CE] shadow-[0_20px_44px_-18px_rgba(21,34,56,0.34)]">
                {/* Crisp white inner mat separating color ring from photograph */}
                <div className="h-full w-full p-2 bg-surface rounded-full">
                  <div className="h-full w-full overflow-hidden rounded-full bg-paper-alt ring-1 ring-navy/10">
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt={PERSONAL_INFO.profileImageAlt}
                      className="w-full h-full object-cover object-[50%_22%] contrast-[1.03] saturate-[1.06] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
