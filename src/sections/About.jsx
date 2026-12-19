import { motion } from 'framer-motion'
import {
  Building2,
  Code2,
  GraduationCap,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react'
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolioData'

const FACT_ICONS = {
  'Full Name': User,
  Identity: Sparkles,
  Origin: MapPin,
  Degree: GraduationCap,
  University: Building2,
  Focus: Code2,
}

const APPROACH_PILLARS = [
  {
    index: '01',
    title: 'Problem Solving',
    description: 'Breaking complex ideas into smaller parts and testing step by step.',
  },
  {
    index: '02',
    title: 'Clean Craft',
    description: 'Writing readable code with attention to usability and small details.',
  },
  {
    index: '03',
    title: 'Steady Learning',
    description: 'Building deep foundations rather than chasing passing trends.',
  },
]

export default function About() {
  const [leadParagraph, ...restParagraphs] = ABOUT_CONTENT.paragraphs

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-rule relative py-12 sm:py-14 lg:py-16 bg-paper overflow-x-clip"
    >
      {/* Subtle quiet background tint on the right side for editorial depth */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,rgba(53,92,138,0.055)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-editorial relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-8 sm:mb-9"
        >
          <p className="label-mono mb-3 flex items-center gap-3">
            <span className="inline-block w-8 h-[1.5px] bg-accent" aria-hidden="true" />
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="text-[1.95rem] sm:text-[2.35rem] lg:text-[2.55rem] font-semibold leading-[1.18] text-navy"
          >
            {ABOUT_CONTENT.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Deep Navy Profile Overview Card */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="relative overflow-hidden rounded-md bg-navy text-paper border border-navy-soft shadow-[0_22px_48px_-24px_rgba(21,34,56,0.45)]">
              {/* Top navy → muted blue → slate accent bar */}
              <div
                className="h-1 w-full bg-linear-to-r from-[#83A6CE] via-accent to-navy-soft"
                aria-hidden="true"
              />

              {/* Subtle soft highlight inside top corner */}
              <div
                className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[radial-gradient(circle,rgba(131,166,206,0.16)_0%,transparent_70%)]"
                aria-hidden="true"
              />

              <div className="relative p-5 sm:p-7">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/12">
                  <p className="font-mono text-[0.72rem] tracking-[0.14em] uppercase text-[#9EB9D8]">
                    Profile Snapshot
                  </p>
                  <span className="font-serif text-[0.95rem] font-semibold text-white/90">
                    {PERSONAL_INFO.monogram}
                    <span className="text-[#83A6CE]">.</span>
                  </span>
                </div>

                <dl className="divide-y divide-white/10">
                  {ABOUT_CONTENT.quickFacts.map((fact) => {
                    const Icon = FACT_ICONS[fact.label] || Sparkles
                    return (
                      <div
                        key={fact.label}
                        className="py-3.5 flex flex-col min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between gap-1.5 min-[420px]:gap-4 text-[0.875rem]"
                      >
                        <dt className="inline-flex items-center gap-2.5 text-paper/68 shrink-0">
                          <span
                            className="w-7 h-7 rounded-sm bg-white/6 border border-white/10 inline-flex items-center justify-center text-[#9EB9D8]"
                            aria-hidden="true"
                          >
                            <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                          </span>
                          <span>{fact.label}</span>
                        </dt>
                        <dd className="text-white font-medium min-[420px]:text-right pl-9.5 min-[420px]:pl-0 break-words">
                          {fact.value}
                        </dd>
                      </div>
                    )
                  })}
                </dl>

                <div className="mt-5 pt-4 border-t border-white/12 flex items-center justify-between gap-3 text-[0.76rem] font-mono text-paper/60">
                  <span>{PERSONAL_INFO.department}</span>
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Right: Editorial Narrative + Approach Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Pull-lead opening paragraph */}
            {leadParagraph && (
              <div className="relative bg-surface border border-line rounded-md p-6 sm:p-7 shadow-[0_6px_22px_-16px_rgba(21,34,56,0.16)]">
                <span
                  className="absolute left-0 top-5 bottom-5 w-0.75 rounded-r-full bg-linear-to-b from-navy via-accent to-[#83A6CE]"
                  aria-hidden="true"
                />
                <p className="text-[1.04rem] sm:text-[1.08rem] leading-[1.82] text-navy/92 font-normal pl-2">
                  {leadParagraph}
                </p>
              </div>
            )}

            {/* Supporting story paragraphs */}
            <div className="space-y-5 px-1 sm:px-2">
              {restParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-[64ch] text-[0.975rem] leading-[1.85] text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Three quiet approach pillars */}
            <div className="mt-4 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-4">
              {APPROACH_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="group relative bg-surface border border-line rounded-sm p-5 transition-colors duration-200 hover:border-accent/45 overflow-hidden"
                >
                  <span
                    className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-navy via-accent to-[#83A6CE] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[0.72rem] tracking-[0.12em] text-accent">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-sans text-[0.95rem] font-semibold text-navy leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[0.83rem] leading-[1.6] text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
