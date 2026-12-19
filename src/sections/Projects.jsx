import { useMemo, useState } from 'react'
import { PROJECTS_DATA } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const categories = useMemo(
    () => Array.from(new Set(PROJECTS_DATA.map((p) => p.category))),
    []
  )
  // Only show filtering when there are enough projects across multiple categories.
  const showFilter = PROJECTS_DATA.length >= 4 && categories.length > 1
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = useMemo(() => {
    if (!showFilter || activeCategory === 'All') return PROJECTS_DATA
    return PROJECTS_DATA.filter((project) => project.category === activeCategory)
  }, [activeCategory, showFilter])

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-rule relative py-12 sm:py-14 lg:py-16 bg-paper overflow-x-clip"
    >
      {/* Subtle quiet radial tint echoing About, Education, Skills & Certifications */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,rgba(53,92,138,0.055)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-editorial relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8 sm:mb-9">
          <div id="projects-heading">
            <SectionHeading
              eyebrow="Selected Work"
              heading="Projects."
              description="Featured spaces highlighting problem statements, technical stacks, and direct links to source code and live builds."
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0 lg:pb-1">
            {showFilter && (
              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2"
              >
                {['All', ...categories].map((category) => {
                  const isSelected = activeCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-1.5 text-[0.8125rem] font-medium rounded-full border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-navy text-paper border-navy'
                          : 'bg-surface text-ink-muted border-line-strong hover:text-navy hover:border-accent/50'
                      }`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
            )}

            {!showFilter && (
              <p className="font-mono text-[0.76rem] uppercase tracking-widest text-ink-muted flex items-center gap-2.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>
                  {PROJECTS_DATA.length} {PROJECTS_DATA.length === 1 ? 'Project' : 'Projects'}
                </span>
              </p>
            )}
          </div>
        </div>

        <div className="space-y-8 lg:space-y-10">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
