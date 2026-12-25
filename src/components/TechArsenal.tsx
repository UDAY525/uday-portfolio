import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Cpu, Globe, Server, Database, Cloud } from 'lucide-react'
import { SKILL_GROUPS, MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/portfolio'
import { ArmorCard } from './ArmorCard'

const GROUP_ICONS: Record<string, typeof Cpu> = {
  languages: Cpu,
  frontend: Globe,
  backend: Server,
  data: Database,
  'cloud-ai': Cloud,
}

const ACCENT_MAP = {
  crimson: {
    icon: 'text-[#FF5C72] border-[#E11D38]/40 bg-[#E11D38]/10',
    dot: 'bg-[#E11D38]',
    hover: 'hover:border-[#E11D38]/60 hover:bg-[#E11D38]/10 hover:text-white',
    label: 'text-[#FF5C72]',
  },
  gold: {
    icon: 'text-[#F2B749] border-[#F2B749]/40 bg-[#F2B749]/10',
    dot: 'bg-[#F2B749]',
    hover: 'hover:border-[#F2B749]/60 hover:bg-[#F2B749]/10 hover:text-white',
    label: 'text-[#F2B749]',
  },
  cyan: {
    icon: 'text-[#3CE8FF] border-[#3CE8FF]/40 bg-[#3CE8FF]/10',
    dot: 'bg-[#3CE8FF]',
    hover: 'hover:border-[#3CE8FF]/60 hover:bg-[#3CE8FF]/10 hover:text-white',
    label: 'text-[#3CE8FF]',
  },
}

export function TechArsenal() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Dual opposing horizontal parallax marquee bands!
  const row1X = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const row2X = useTransform(scrollYProgress, [0, 1], ['-18%', '0%'])

  return (
    <section
      id="stack"
      ref={ref}
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Opposing Parallax Marquee Ribbons */}
      <div
        aria-hidden
        className="pointer-events-none mb-16 flex flex-col gap-3 border-y border-white/8 bg-white/[0.015] py-5 md:mb-24"
      >
        <motion.div style={{ x: row1X }} className="flex shrink-0 gap-8 whitespace-nowrap">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
            <span
              key={`r1-${i}`}
              className="font-display flex items-center gap-8 text-2xl font-bold tracking-[0.14em] text-white/15 sm:text-3xl md:text-4xl"
            >
              <span>{item}</span>
              <span className="h-2 w-2 rotate-45 bg-[#F2B749]/60" />
            </span>
          ))}
        </motion.div>
        <motion.div style={{ x: row2X }} className="flex shrink-0 gap-8 whitespace-nowrap">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
            <span
              key={`r2-${i}`}
              className="font-display flex items-center gap-8 text-2xl font-bold tracking-[0.14em] text-[#3CE8FF]/18 sm:text-3xl md:text-4xl"
            >
              <span>{item}</span>
              <span className="h-2 w-2 rotate-45 bg-[#E11D38]/60" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col items-start md:items-center md:text-center"
        >
          <span className="chamfer-pill font-mono-hud border border-[#F2B749]/45 bg-[#F2B749]/10 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#F2B749]">
            04 // TECH ARSENAL
          </span>
          <h2 className="font-display mt-5 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl md:text-6xl">
            Frameworks &amp;{' '}
            <span className="bg-gradient-to-r from-[#F2B749] via-[#E11D38] to-[#3CE8FF] bg-clip-text text-transparent">
              Stack
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9AA5B8] sm:text-base">
            Every language, runtime, database, messaging queue, cloud platform, and AI tool I reach for when shipping reliable software.
          </p>
          {/* Tier Legend */}
          <div className="font-mono-hud mt-6 flex flex-wrap items-center gap-5 text-[10px] tracking-[0.18em] text-[#9AA5B8]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rotate-45 bg-[#3CE8FF]" />
              CORE DAILY
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rotate-45 bg-[#F2B749]" />
              PROFICIENT
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rotate-45 bg-[#E11D38]" />
              WORKING
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] || Cpu
            const style = ACCENT_MAP[group.accent]
            // Balanced bento spanning: 2-2-2 top row, 3-3 bottom row on lg
            const span = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={span}
              >
                <ArmorCard accent={group.accent} chamfer="md" tiltStrength={8}>
                  <div className="flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className={`font-mono-hud text-[10px] tracking-[0.22em] ${style.label}`}>
                          {group.code}
                        </div>
                        <h3 className="font-display mt-1.5 text-xl font-bold tracking-[0.03em] text-white sm:text-2xl">
                          {group.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#8B95A9]">{group.subtitle}</p>
                      </div>
                      <div
                        className={`chamfer-sm flex h-11 w-11 shrink-0 items-center justify-center border ${style.icon}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {group.skills.map((skill) => {
                        const tierDot =
                          skill.tier === 'Core'
                            ? 'bg-[#3CE8FF]'
                            : skill.tier === 'Proficient'
                            ? 'bg-[#F2B749]'
                            : 'bg-[#E11D38]'
                        return (
                          <span
                            key={skill.name}
                            title={`${skill.name} — ${skill.tier}`}
                            className={`chamfer-sm font-mono-hud inline-flex cursor-default items-center gap-2 border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#E2E8F0] transition-all duration-200 hover:-translate-y-0.5 ${style.hover}`}
                          >
                            <span className={`h-1.5 w-1.5 rotate-45 ${tierDot}`} />
                            {skill.name}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </ArmorCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
