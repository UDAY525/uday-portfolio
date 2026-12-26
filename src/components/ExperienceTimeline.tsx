import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MapPin, Calendar, ChevronRight } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolio'
import { ArmorCard } from './ArmorCard'
import { ChamferPill } from './Chamfer'
import { useLanguage } from '../i18n/LanguageContext'
import { CARD_TRANSLATIONS } from '../i18n/cardTranslations'

const NODE_STYLE = {
  crimson: {
    border: '#E11D38',
    glow: 'shadow-[0_0_24px_rgba(225,29,56,0.75)]',
    core: 'bg-[#E11D38]',
    pillTone: 'crimson' as const,
    text: 'text-[#FF5C72]',
  },
  gold: {
    border: '#F2B749',
    glow: 'shadow-[0_0_24px_rgba(242,183,73,0.7)]',
    core: 'bg-[#F2B749]',
    pillTone: 'gold' as const,
    text: 'text-[#F2B749]',
  },
  cyan: {
    border: '#3CE8FF',
    glow: 'shadow-[0_0_24px_rgba(60,232,255,0.7)]',
    core: 'bg-[#3CE8FF]',
    pillTone: 'cyan' as const,
    text: 'text-[#3CE8FF]',
  },
}

export function ExperienceTimeline() {
  const { t, lang } = useLanguage()
  const expCopyMap = CARD_TRANSLATIONS[lang]?.experience
  const sectionRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const { scrollYProgress: spineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })

  const spineHeight = useTransform(spineProgress, [0, 1], ['0%', '100%'])
  const bgParallaxY = useTransform(sectionProgress, [0, 1], ['-8%', '10%'])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Multi-layered parallax backdrop */}
      <motion.div
        aria-hidden
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="hud-grid-bg absolute inset-[-10%] opacity-40" />
        <div className="absolute top-1/4 -left-40 h-[480px] w-[480px] rounded-full bg-[#E11D38]/10 blur-[120px]" />
        <div className="absolute right-[-120px] bottom-1/4 h-[480px] w-[480px] rounded-full bg-[#3CE8FF]/10 blur-[120px]" />
        <div className="font-display absolute top-20 left-1/2 -translate-x-1/2 text-[14vw] font-bold tracking-[0.14em] whitespace-nowrap text-white/[0.018] select-none">
          FLIGHT LOG
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col items-start md:mb-24 md:items-center md:text-center"
        >
          <ChamferPill tone="crimson" innerClassName="text-[#FF6B81]">
            {t.experience.badge}
          </ChamferPill>
          <h2 className="font-display mt-5 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl md:text-6xl">
            {t.experience.titleA}{' '}
            <span className="bg-gradient-to-r from-[#F2B749] via-[#E11D38] to-[#3CE8FF] bg-clip-text text-transparent">
              {t.experience.titleB}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9AA5B8] sm:text-base">
            {t.experience.subtitle}
          </p>
        </motion.div>

        {/* Timeline Spine & Cards */}
        <div ref={timelineRef} className="relative">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-5 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden
            style={{ height: spineHeight }}
            className="absolute top-0 left-5 w-[2px] bg-gradient-to-b from-[#E11D38] via-[#F2B749] to-[#3CE8FF] shadow-[0_0_18px_rgba(242,183,73,0.65)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-20">
            {EXPERIENCES.map((exp, idx) => {
              const isLeft = idx % 2 === 0
              const style = NODE_STYLE[exp.accent]
              const local = expCopyMap?.[exp.id]
              const role = local?.role || exp.role
              const period = local?.period || exp.period
              const badge = local?.badge || exp.badge
              const summary = local?.summary || exp.summary
              const highlights = local?.highlights || exp.highlights

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12"
                >
                  {/* Unbroken chamfered diamond node */}
                  <div
                    aria-hidden
                    className={`absolute top-8 left-5 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center md:left-1/2`}
                  >
                    <div
                      className={`chamfer-sm flex h-8 w-8 rotate-45 items-center justify-center p-[2px] ${style.glow}`}
                      style={{ background: style.border }}
                    >
                      <div className="chamfer-sm-inner flex h-full w-full items-center justify-center bg-[#06070A]">
                        <span className={`h-2.5 w-2.5 ${style.core} animate-pulse`} />
                      </div>
                    </div>
                  </div>

                  {/* Connector beam on desktop */}
                  <div
                    aria-hidden
                    className={`hidden md:block absolute top-[51px] h-px w-8 bg-gradient-to-r from-white/25 to-transparent ${
                      isLeft
                        ? 'right-1/2 mr-5 bg-gradient-to-l'
                        : 'left-1/2 ml-5 bg-gradient-to-r'
                    }`}
                  />

                  {/* Card Slot */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'
                    }`}
                  >
                    <ArmorCard accent={exp.accent} chamfer="notch" tiltStrength={6}>
                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-hud text-[10px] tracking-[0.2em] text-[#8B95A9]">
                            {exp.sector}
                          </span>
                          <ChamferPill
                            tone={style.pillTone}
                            innerClassName={`px-3 py-0.5 text-[10px] font-semibold tracking-[0.16em] ${style.text}`}
                          >
                            {badge}
                          </ChamferPill>
                        </div>

                        <h3 className="font-display mt-3 text-2xl font-bold tracking-[0.03em] text-white sm:text-[1.7rem]">
                          {exp.company}
                        </h3>
                        <div className={`font-display mt-1 text-sm font-semibold tracking-[0.04em] sm:text-base ${style.text}`}>
                          {role}
                        </div>

                        <div className="font-mono-hud mt-3 flex flex-wrap items-center gap-4 text-[11px] text-[#9AA5B8]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#F2B749]" />
                            {period}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#3CE8FF]" />
                            {exp.location}
                          </span>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]/90">
                          {summary}
                        </p>

                        <ul className="mt-4 space-y-2.5 border-t border-white/8 pt-4">
                          {highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#A9B4C7]"
                            >
                              <ChevronRight className={`mt-0.5 h-4 w-4 shrink-0 ${style.text}`} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {exp.tech.map((t) => (
                            <span
                              key={t}
                              className="cb-frame chamfer-sm"
                              style={{
                                '--cb-border': 'rgba(255,255,255,0.12)',
                                '--cb-bg': '#101520',
                              } as React.CSSProperties}
                            >
                              <span className="cb-inner chamfer-sm-inner font-mono-hud px-2.5 py-1 text-[10px] tracking-[0.12em] text-[#D1D5DB]">
                                {t}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </ArmorCard>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
