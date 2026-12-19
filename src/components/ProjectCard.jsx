import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Database,
  Layers,
  Server,
  Shield,
  SlidersHorizontal,
  Target,
} from 'lucide-react'
import { GitHubIcon } from './SocialIcons'

const HIGHLIGHT_META = {
  Frontend: { icon: Layers, accent: '#1F7A8C', bg: '#ECF6F8', border: '#CBE3E8' },
  Backend: { icon: Server, accent: '#3F6F3D', bg: '#EFF5EE', border: '#D1E2CE' },
  Database: { icon: Database, accent: '#2C6384', bg: '#EEF4F8', border: '#CFDDE7' },
  Security: { icon: Shield, accent: '#3A4E7A', bg: '#F0F3F8', border: '#D4DCEB' },
  Models: { icon: BrainCircuit, accent: '#1F3A5F', bg: '#EEF2F7', border: '#CFD9E5' },
  Preprocessing: { icon: SlidersHorizontal, accent: '#3F6F3D', bg: '#EFF5EE', border: '#D1E2CE' },
  Visualization: { icon: BarChart3, accent: '#1F7A8C', bg: '#ECF6F8', border: '#CBE3E8' },
  Impact: { icon: Target, accent: '#3A4E7A', bg: '#F0F3F8', border: '#D4DCEB' },
}

const DEFAULT_META = { icon: Layers, accent: '#355C8A', bg: '#F1F4F8', border: '#D6DFEA' }

export default function ProjectCard({ project, index }) {
  const isReversed = index % 2 === 1
  const isLogoPlate = project.imageFit === 'contain'
  const [activeLayer, setActiveLayer] = useState(null)

  const hasLinks = Boolean(project.githubUrl || project.liveUrl)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden bg-surface border border-line rounded-lg shadow-[0_24px_60px_-30px_rgba(21,34,56,0.28)] transition-all duration-300 hover:border-accent/45"
    >
      {/* Top navy → muted blue → slate accent ribbon */}
      <div
        className="h-1 w-full bg-linear-to-r from-navy via-accent to-[#83A6CE]"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Visual brand stage */}
        <div
          className={`${isLogoPlate ? 'lg:col-span-5' : 'lg:col-span-7'} relative overflow-hidden ${
            isReversed
              ? 'lg:order-2 lg:border-l border-b lg:border-b-0 border-line'
              : 'lg:order-1 lg:border-r border-b lg:border-b-0 border-line'
          }`}
        >
          {isLogoPlate ? (
            <div className="relative h-full min-h-68 sm:min-h-80 lg:min-h-92 bg-navy text-paper p-5 sm:p-8 flex flex-col justify-between">
              {/* Subtle dotted blueprint grid background */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.16]"
                style={{
                  backgroundImage: 'radial-gradient(#9EB9D8 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
                aria-hidden="true"
              />

              {/* Quiet muted-blue ambient glow */}
              <div
                className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(131,166,206,0.24)_0%,transparent_70%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 -left-16 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(53,92,138,0.28)_0%,transparent_70%)]"
                aria-hidden="true"
              />

              {/* Stage header */}
              <div className="relative flex items-center justify-between gap-3">
                <span className="font-mono text-[0.72rem] tracking-[0.14em] uppercase text-[#9EB9D8]">
                  {project.index} · Featured Build
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[0.68rem] tracking-[0.08em] uppercase text-white/90">
                  {project.category}
                </span>
              </div>

              {/* Elevated white pedestal for KIITGO emblem */}
              <div className="relative my-6 sm:my-8 flex flex-col items-center justify-center">
                <div className="relative w-full max-w-48 min-[400px]:max-w-56 sm:max-w-64 aspect-square rounded-2xl bg-white p-5 sm:p-7 shadow-[0_22px_50px_-16px_rgba(0,0,0,0.5)] ring-1 ring-white/25 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Subtle system / pipeline flow motif footer */}
              <div className="relative pt-5 border-t border-white/12">
                {project.flowNodes && project.flowNodes.length > 0 && (
                  <div
                    className="flex items-center justify-between gap-2 font-mono text-[0.68rem] uppercase tracking-widest text-[#9EB9D8]"
                    aria-label={`Pipeline flow: ${project.flowNodes.map((n) => n.label).join(' to ')}`}
                  >
                    {project.flowNodes.map((node, nodeIdx) => (
                      <div
                        key={node.label}
                        className={`flex items-center gap-2 ${nodeIdx < project.flowNodes.length - 1 ? 'flex-1' : ''}`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-white/90 shrink-0">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: node.color }}
                            aria-hidden="true"
                          />
                          {node.label}
                        </span>
                        {nodeIdx < project.flowNodes.length - 1 && (
                          <span
                            className="flex-1 border-t border-dashed border-white/25"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {project.repoName && (
                  <p className="mt-3 text-center font-mono text-[0.72rem] text-paper/58">
                    {project.repoName}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full bg-paper-alt p-5 sm:p-6 flex items-center">
              <div className="relative w-full aspect-16/10 overflow-hidden rounded-sm border border-line-strong/80 bg-surface shadow-[0_10px_26px_-18px_rgba(21,34,56,0.28)]">
                <img
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
                <span
                  className="pointer-events-none absolute top-3.5 left-3.5 px-2.5 py-1 rounded-sm bg-navy/90 text-paper font-mono text-[0.72rem] tracking-[0.12em] backdrop-blur-[2px]"
                  aria-hidden="true"
                >
                  {project.index}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Details & interactive architecture side */}
        <div
          className={`${isLogoPlate ? 'lg:col-span-7' : 'lg:col-span-5'} p-5 sm:p-8 lg:p-10 flex flex-col justify-between ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <p className="font-mono text-[0.74rem] uppercase tracking-widest text-accent flex items-center gap-2">
                <span className="inline-block w-5 h-[1.5px] bg-accent" aria-hidden="true" />
                <span>{project.subtitle || project.category}</span>
              </p>
              {project.year && (
                <span className="px-2.5 py-0.5 rounded-full bg-paper-alt border border-line font-mono text-[0.72rem] text-ink-muted">
                  {project.year}
                </span>
              )}
            </div>

            <h3 className="font-serif text-[1.55rem] sm:text-[1.85rem] font-semibold text-navy leading-[1.2]">
              {project.title}
            </h3>

            <p className="mt-4 text-[0.96rem] leading-[1.8] text-ink-muted max-w-[62ch]">
              {project.summary}
            </p>

            {/* Interactive architecture breakdown cards */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-7">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-muted">
                    System Architecture
                  </p>
                  <span className="font-mono text-[0.68rem] text-ink-muted/75">
                    {activeLayer ? 'Click again to reset' : 'Hover or click a layer'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.highlights.map((item) => {
                    const meta = HIGHLIGHT_META[item.label] || DEFAULT_META
                    const Icon = meta.icon
                    const isSelected = activeLayer === item.label
                    const isDimmed = activeLayer && !isSelected

                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() =>
                          setActiveLayer((prev) => (prev === item.label ? null : item.label))
                        }
                        aria-pressed={isSelected}
                        className={`text-left rounded-md p-4 border transition-all duration-200 flex items-start gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-navy text-paper border-navy shadow-[0_12px_28px_-14px_rgba(21,34,56,0.45)] -translate-y-0.5'
                            : isDimmed
                              ? 'bg-paper/60 border-line opacity-60 hover:opacity-100 hover:border-line-strong'
                              : 'bg-paper border-line hover:bg-surface hover:border-accent/45 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-16px_rgba(21,34,56,0.28)]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-8 h-8 rounded-md inline-flex items-center justify-center shrink-0 border transition-colors duration-200 ${
                            isSelected ? 'bg-white/12 border-white/20 text-[#9EB9D8]' : ''
                          }`}
                          style={
                            isSelected
                              ? undefined
                              : {
                                  color: meta.accent,
                                  backgroundColor: meta.bg,
                                  borderColor: meta.border,
                                }
                          }
                          aria-hidden="true"
                        >
                          <Icon className="w-4 h-4" strokeWidth={1.85} />
                        </span>
                        <span className="min-w-0 block">
                          <span
                            className={`block font-mono text-[0.68rem] uppercase tracking-[0.09em] ${
                              isSelected ? 'text-[#9EB9D8]' : 'text-accent'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span
                            className={`block mt-1 text-[0.83rem] leading-[1.52] font-medium ${
                              isSelected ? 'text-white' : 'text-navy'
                            }`}
                          >
                            {item.value}
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Tech stack pills */}
            <ul
              className="mt-7 pt-5 border-t border-line flex flex-wrap gap-2"
              aria-label={`Technologies used in ${project.title}`}
            >
              {project.technologies.map((tech, idx) => (
                <li
                  key={idx}
                  className="px-3 py-1 text-[0.75rem] font-mono text-navy bg-paper-alt/80 border border-line-strong/80 rounded-full transition-colors duration-200 hover:bg-navy hover:text-paper hover:border-navy"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {hasLinks && (
            <div className="mt-7 pt-5 border-t border-line flex flex-wrap items-center gap-3 text-[0.84rem]">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm font-medium text-navy bg-paper border border-line-strong hover:bg-navy hover:text-paper hover:border-navy transition-colors duration-200"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm font-medium bg-navy text-paper border border-navy hover:bg-navy-soft transition-colors duration-200"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
