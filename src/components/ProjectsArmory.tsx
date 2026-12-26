import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ArrowUpRight, X, Layers } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { ArmorCard } from './ArmorCard'
import { ChamferLink, ChamferButton, ChamferPill } from './Chamfer'
import { useLanguage } from '../i18n/LanguageContext'
import { CARD_TRANSLATIONS } from '../i18n/cardTranslations'
import { ambientAudio } from '../utils/ambientAudio'

const CATEGORIES = ['ALL', 'Full-Stack', 'Backend & AI', 'Real-Time & Tools'] as const

const ACCENT_UI = {
  crimson: {
    pillTone: 'crimson' as const,
    label: 'text-[#FF5C72]',
    dot: 'bg-[#E11D38]',
  },
  gold: {
    pillTone: 'gold' as const,
    label: 'text-[#F2B749]',
    dot: 'bg-[#F2B749]',
  },
  cyan: {
    pillTone: 'cyan' as const,
    label: 'text-[#3CE8FF]',
    dot: 'bg-[#3CE8FF]',
  },
}

export function ProjectsArmory() {
  const { t, lang } = useLanguage()
  const projectCopyMap = CARD_TRANSLATIONS[lang]?.projects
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
            <ChamferPill tone="cyan" innerClassName="text-[#3CE8FF]">
              {t.projects.badge}
            </ChamferPill>
            <h2 className="font-display mt-5 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl md:text-6xl">
              {t.projects.titleA}{' '}
              <span className="bg-gradient-to-r from-[#3CE8FF] via-[#F2B749] to-[#E11D38] bg-clip-text text-transparent">
                {t.projects.titleB}
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9AA5B8] sm:text-base">
              {t.projects.subtitle}
            </p>
          </div>

          <ChamferLink
            href="https://github.com/UDAY525?tab=repositories"
            target="_blank"
            rel="noreferrer"
            onClick={() => ambientAudio.play('confirm')}
            tone="neutral"
            className="w-fit hover:shadow-[0_0_24px_rgba(242,183,73,0.22)]"
            innerClassName="font-mono-hud gap-2 px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-white hover:text-[#F2B749]"
          >
            <Github className="h-4 w-4" />
            {t.projects.allRepos}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </ChamferLink>
        </motion.div>

        {/* Filter Tabs (non-solid tabs get unbroken chamfered border!) */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat, catIdx) => {
            const active = filter === cat
            const label =
              cat === 'ALL'
                ? t.projects.filters.all
                : cat === 'Full-Stack'
                ? t.projects.filters.fullStack
                : cat === 'Backend & AI'
                ? t.projects.filters.backendAi
                : t.projects.filters.realtimeTools
            if (active) {
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    ambientAudio.play('tab', catIdx)
                    setFilter(cat)
                  }}
                  className="chamfer-btn font-mono-hud relative cursor-pointer bg-gradient-to-r from-[#F2B749] via-[#E5A028] to-[#3CE8FF] px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-[#06070A] uppercase shadow-[0_0_20px_rgba(242,183,73,0.28)]"
                >
                  {label}
                </button>
              )
            }
            return (
              <ChamferButton
                key={cat}
                type="button"
                onClick={() => {
                  ambientAudio.play('tab', catIdx)
                  setFilter(cat)
                }}
                tone="subtle"
                innerClassName="font-mono-hud px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#9AA5B8] uppercase hover:text-white"
              >
                {label}
              </ChamferButton>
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
              const local = projectCopyMap?.[project.id]
              const tagline = local?.tagline || project.tagline
              const description = local?.description || project.description
              const metric = local?.metric || project.metric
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
                    onClick={() => {
                      ambientAudio.play('inspect')
                      setSelected(project)
                    }}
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

                          {metric && (
                            <ChamferPill
                              tone={ui.pillTone}
                              innerClassName={`px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] ${ui.label}`}
                            >
                              {metric}
                            </ChamferPill>
                          )}
                        </div>

                        {/* Title & tagline */}
                        <h3 className="font-display mt-4 text-2xl font-bold tracking-[0.02em] text-white transition-colors duration-200 group-hover:text-[#F2B749]">
                          {project.title}
                        </h3>
                        <p className={`font-display mt-1 text-xs font-semibold tracking-[0.12em] uppercase ${ui.label}`}>
                          {tagline}
                        </p>

                        <p className="mt-3.5 text-sm leading-relaxed text-[#A9B4C7]">
                          {description}
                        </p>
                      </div>

                      {/* Tech stack & actions */}
                      <div className="mt-6">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="cb-frame chamfer-sm"
                              style={{
                                '--cb-border': 'rgba(255,255,255,0.12)',
                                '--cb-bg': '#101520',
                              } as React.CSSProperties}
                            >
                              <span className="cb-inner chamfer-sm-inner font-mono-hud px-2.5 py-1 text-[10px] tracking-[0.08em] text-[#CBD5E1]">
                                {t}
                              </span>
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
                              {t.projects.code}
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
                                {t.projects.live}
                              </a>
                            )}
                          </div>

                          <span className="font-mono-hud inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.18em] text-[#8B95A9] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-white">
                            <Layers className="h-3 w-3" />
                            {t.projects.inspect}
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
                <ChamferButton
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelected(null)}
                  tone="neutral"
                  className="absolute top-5 right-5 h-9 w-9"
                  style={{ '--cb-border-hover': '#E11D38' } as React.CSSProperties}
                  innerClassName="text-[#CBD5E1] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </ChamferButton>

                <div className="font-mono-hud flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#8B95A9]">
                  <span>{selected.code}</span>
                  <span>//</span>
                  <span className={ACCENT_UI[selected.accent].label}>{selected.category}</span>
                </div>

                <h3 className="font-display mt-3 pr-10 text-3xl font-bold text-white sm:text-4xl">
                  {selected.title}
                </h3>
                <p className={`font-display mt-1 text-sm font-semibold tracking-[0.12em] uppercase ${ACCENT_UI[selected.accent].label}`}>
                  {projectCopyMap?.[selected.id]?.tagline || selected.tagline}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {projectCopyMap?.[selected.id]?.description || selected.description}
                </p>

                <div className="mt-6">
                  <div className="font-mono-hud mb-2.5 text-[10px] tracking-[0.22em] text-[#8B95A9]">
                    {t.projects.modalStack}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.tech.map((t) => (
                      <span
                        key={t}
                        className="cb-frame chamfer-sm"
                        style={{
                          '--cb-border': 'rgba(255,255,255,0.16)',
                          '--cb-bg': '#121826',
                        } as React.CSSProperties}
                      >
                        <span className="cb-inner chamfer-sm-inner font-mono-hud px-3 py-1.5 text-[11px] text-white">
                          {t}
                        </span>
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
                    {t.projects.viewSource}
                  </a>
                  {selected.demo && (
                    <ChamferLink
                      href={selected.demo}
                      target="_blank"
                      rel="noreferrer"
                      tone="cyan"
                      innerClassName="font-mono-hud gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#3CE8FF]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {t.projects.openDemo}
                    </ChamferLink>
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
