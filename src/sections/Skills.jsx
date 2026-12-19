import { motion } from 'framer-motion'
import {
  Code2,
  Compass,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import SkillItem from '../components/SkillItem'

const CATEGORY_ICONS = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Compass,
}

export default function Skills() {
  const totalSkills = SKILL_CATEGORIES.reduce((sum, group) => sum + group.items.length, 0)

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-rule relative py-12 sm:py-14 lg:py-16 bg-paper overflow-x-clip"
    >
      {/* Subtle quiet radial tint echoing About & Education */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,rgba(53,92,138,0.055)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-editorial relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sm:mb-9">
          <div id="skills-heading">
            <SectionHeading
              eyebrow="Technical Skills"
              heading="Tools and technical foundations."
              description="Languages, frameworks, databases, and core computer science concepts I work with."
            />
          </div>

          <p className="font-mono text-[0.76rem] uppercase tracking-widest text-ink-muted shrink-0 flex items-center gap-2.5 md:pb-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>{SKILL_CATEGORIES.length} Domains</span>
            <span className="text-line-strong" aria-hidden="true">/</span>
            <span>{totalSkills} Skills</span>
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="bg-surface border border-line rounded-md shadow-[0_18px_44px_-26px_rgba(21,34,56,0.22)] overflow-hidden"
        >
          {/* Top navy → muted blue → slate accent bar */}
          <div
            className="h-1 w-full bg-linear-to-r from-navy via-accent to-[#83A6CE]"
            aria-hidden="true"
          />

          <div className="divide-y divide-line">
            {SKILL_CATEGORIES.map((group, idx) => {
              const CategoryIcon = CATEGORY_ICONS[group.icon] || Code2
              const rowIndex = group.index || String(idx + 1).padStart(2, '0')

              return (
                <div
                  key={group.id}
                  className="group relative px-4 py-5 sm:px-8 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-8 items-center transition-colors duration-200 hover:bg-paper/75"
                >
                  {/* Subtle left hover indicator bar */}
                  <span
                    className="absolute left-0 top-0 bottom-0 w-0.75 bg-linear-to-b from-navy to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    aria-hidden="true"
                  />

                  <div className="lg:col-span-5 flex items-center gap-4 min-w-0">
                    <span className="hidden sm:inline-block font-mono text-[0.72rem] tracking-widest text-accent/80 w-6 shrink-0">
                      {rowIndex}
                    </span>

                    <span
                      className="w-10 h-10 rounded-md bg-paper-alt border border-line-strong/80 inline-flex items-center justify-center text-accent shrink-0 transition-colors duration-200 group-hover:bg-navy group-hover:text-paper group-hover:border-navy"
                      aria-hidden="true"
                    >
                      <CategoryIcon className="w-4.5 h-4.5" strokeWidth={1.75} />
                    </span>

                    <div className="min-w-0">
                      <h3 className="font-serif text-[1.15rem] sm:text-[1.22rem] font-semibold text-navy leading-snug">
                        {group.category}
                      </h3>
                      <p className="mt-0.5 text-[0.83rem] text-ink-muted leading-relaxed">
                        {group.note}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex flex-wrap lg:justify-start items-center gap-2.5">
                    {group.items.map((skill) => (
                      <SkillItem key={`${group.id}-${skill.name}`} skill={skill} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
