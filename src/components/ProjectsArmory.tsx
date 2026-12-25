import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ArrowUpRight, X, Layers } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { ArmorCard } from './ArmorCard'

const CATEGORIES = ['ALL', 'Full-Stack', 'Backend & AI', 'Real-Time & Tools'] as const

const ACCENT_UI = {
  crimson: {
    pill: 'border-[#E11D38]/50 bg-[#E11D38]/12 text-[#FF6B81]',
    label: 'text-[#FF5C72]',
    dot: 'bg-[#E11D38]',
  },
  gold: {
    pill: 'border-[#F2B749]/50 bg-[#F2B749]/12 text-[#F2B749]',
    label: 'text-[#F2B749]',
    dot: 'bg-[#F2B749]',
  },
  cyan: {
    pill: 'border-[#3CE8FF]/50 bg-[#3CE8FF]/12 text-[#3CE8FF]',
    label: 'text-[#3CE8FF]',
    dot: 'bg-[#3CE8FF]',
  },
}

export function ProjectsArmory() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('ALL')
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const watermarkX = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const glowY = useTransform(scrollYProgress, [0, 1], ['-10%', '12%'])

  const filtered =
    filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Parallax Backdrop */}
      <motion.div aria-hidden style={{ y: glowY }} className="pointer-events-none absolute inset-0">
        <div className="hud-grid-bg absolute inset-[-10%] opacity-35" />
        <div className="absolute top-1/3 right-[-100px] h-[520px] w-[520px] rounded-full bg-[#F2B749]/10 blur-[130px]" />
        <div className="absolute bottom-10 left-[-100px] h-[480px] w-[480px] rounded-full bg-[#E11D38]/10 blur-[130px]" />
      </motion.div>

      <motion.div
        aria-hidden
        style={{ x: watermarkX }}
        className="font-display pointer-events-none absolute top-14 left-0 text-[13vw] font-bold tracking-[0.16em] whitespace-nowrap text-white/[0.018] select-none"
      >
        PROJECT ARMORY // UDAY525
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="chamfer-pill font-mono-hud border border-[#3CE8FF]/45 bg-[#3CE8FF]/10 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#3CE8FF]">
              03 // PROJECT ARMORY
            </span>
            <h2 className="font-display mt-5 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl md:text-6xl">
              Built in the{' '}
              <span className="bg-gradient-to-r from-[#3CE8FF] via-[#F2B749] to-[#E11D38] bg-clip-text text-transparent">
                Lab
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9AA5B8] sm:text-base">
              Selected builds pulled straight from my resume and GitHub—full-stack platforms, AI workflows, commerce engines, and real-time developer tools.
            </p>
          </div>

          <a
            href="https://github.com/UDAY525?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="chamfer-btn font-mono-hud inline-flex w-fit items-center gap-2 border border-white/15 bg-white/[0.04] px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-white transition-all duration-200 hover:border-[#F2B749] hover:text-[#F2B749] hover:shadow-[0_0_24px_rgba(242,183,73,0.22)]"
          >
            <Github className="h-4 w-4" />
            ALL 49 REPOS
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        {/* Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`chamfer-btn font-mono-hud relative cursor-pointer px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-200 ${
                  active
                    ? 'text-[#06070A]'
                    : 'border border-white/12 bg-white/[0.03] text-[#9AA5B8] hover:border-white/25 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterActive"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="chamfer-btn absolute inset-0 -z-10 bg-gradient-to-r from-[#F2B749] via-[#E5A028] to-[#3CE8FF]"
                  />
                )}
                {cat}
              </button>
            )
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const ui = ACCENT_UI[project.accent]
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 26, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.38, delay: (idx % 3) * 0.05 }}
                  className={project.featured && filter === 'ALL' && idx === 0 ? 'lg:col-span-2' : ''}
                >
                  <ArmorCard
                    accent={project.accent}
                    chamfer="notch"
                    tiltStrength={9}
                    onClick={() => setSelected(project)}
                  >
                    <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                      <div>
                        {/* Card header metadata */}
                        <div className="flex items-center justify-between gap-3">
                          <div className="font-mono-hud flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#8B95A9]">
                            <span className={`h-1.5 w-1.5 ${ui.dot}`} />
                            <span>{project.code}</span>
                            <span className="opacity-40">//</span>
                            <span className={ui.label}>{project.category}</span>
                          </div>

                          {project.metric && (
                            <span
                              className={`chamfer-pill font-mono-hud border px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] ${ui.pill}`}
                            >
                              {project.metric}
                            </span>
                          )}
                        </div>

                        {/* Title & tagline */}
                        <h3 className="font-display mt-4 text-2xl font-bold tracking-[0.02em] text-white transition-colors duration-200 group-hover:text-[#F2B749]">
                          {project.title}
                        </h3>
                        <p className={`font-display mt-1 text-xs font-semibold tracking-[0.12em] uppercase ${ui.label}`}>
                          {project.tagline}
                        </p>

                        <p className="mt-3.5 text-sm leading-relaxed text-[#A9B4C7]">
                          {project.description}
                        </p>
                      </div>

                      {/* Tech stack & actions */}
                      <div className="mt-6">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="chamfer-sm font-mono-hud border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] tracking-[0.08em] text-[#CBD5E1] transition-colors duration-200 group-hover:border-white/22 group-hover:bg-white/[0.07]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                          <div className="flex items-center gap-3">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="font-mono-hud inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[#CBD5E1] transition-colors hover:text-[#F2B749]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              CODE
                            </a>
                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="font-mono-hud inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[#3CE8FF] transition-colors hover:text-white"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                LIVE
                              </a>
                            )}
                          </div>

                          <span className="font-mono-hud inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.18em] text-[#8B95A9] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-white">
                            <Layers className="h-3 w-3" />
                            INSPECT
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </ArmorCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Chamfered Project Blueprint Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="chamfer-notch relative w-full max-w-2xl bg-gradient-to-br from-[#F2B749]/45 via-[#3CE8FF]/35 to-[#E11D38]/45 p-[1.5px] shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
            >
              <div className="chamfer-notch relative bg-[#0B0F18] p-7 sm:p-9">
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelected(null)}
                  className="chamfer-btn absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center border border-white/15 bg-white/5 text-[#CBD5E1] hover:border-[#E11D38] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="font-mono-hud flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8B95A9]">
                  <span>{selected.code}</span>
                  <span>//</span>
                  <span className={ACCENT_UI[selected.accent].label}>{selected.category}</span>
                </div>

                <h3 className="font-display mt-3 pr-10 text-3xl font-bold text-white sm:text-4xl">
                  {selected.title}
                </h3>
                <p className={`font-display mt-1 text-sm font-semibold tracking-[0.12em] uppercase ${ACCENT_UI[selected.accent].label}`}>
                  {selected.tagline}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {selected.description}
                </p>

                <div className="mt-6">
                  <div className="font-mono-hud mb-2.5 text-[10px] tracking-[0.22em] text-[#8B95A9]">
                    SYSTEM ARCHITECTURE &amp; STACK
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.tech.map((t) => (
                      <span
                        key={t}
                        className="chamfer-sm font-mono-hud border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[11px] text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="chamfer-btn font-mono-hud inline-flex items-center gap-2 bg-gradient-to-r from-[#F2B749] to-[#E5A028] px-5 py-2.5 text-xs font-bold tracking-[0.18em] text-[#06070A] hover:brightness-110"
                  >
                    <Github className="h-4 w-4" />
                    VIEW SOURCE
                  </a>
                  {selected.demo && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="chamfer-btn font-mono-hud inline-flex items-center gap-2 border border-[#3CE8FF]/50 bg-[#3CE8FF]/12 px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#3CE8FF] hover:bg-[#3CE8FF]/22"
                    >
                      <ExternalLink className="h-4 w-4" />
                      OPEN LIVE DEMO
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
