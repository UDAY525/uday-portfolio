import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { IMPACT_METRICS } from '../data/portfolio'
import { ArmorCard } from './ArmorCard'
import { useLanguage } from '../i18n/LanguageContext'
import { ambientAudio } from '../utils/ambientAudio'

const VALUE_COLOR = {
  gold: 'text-[#F2B749] text-glow-gold',
  cyan: 'text-[#3CE8FF] text-glow-cyan',
  crimson: 'text-[#FF3D57] text-glow-crimson',
}

export function ImpactStrip() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const yEven = useTransform(scrollYProgress, [0, 1], [32, -32])
  const yOdd = useTransform(scrollYProgress, [0, 1], [-24, 24])
  const localizedLabels = [t.stats.leetcode, t.stats.features, t.stats.conversion, t.stats.cgpa]

  return (
    <section
      ref={ref}
      className="relative z-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {IMPACT_METRICS.map((metric, idx) => (
          <motion.div
            key={metric.label}
            style={{ y: idx % 2 === 0 ? yEven : yOdd }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
          >
            <ArmorCard
              accent={metric.accent}
              chamfer="md"
              tiltStrength={10}
              onClick={
                metric.href
                  ? () => {
                      ambientAudio.play('inspect')
                      window.open(metric.href, '_blank', 'noopener,noreferrer')
                    }
                  : undefined
              }
            >
              <div className="flex h-full flex-col justify-between p-6">
                <div className="font-mono-hud flex items-center justify-between text-[10px] tracking-[0.22em] text-[#8B95A9]">
                  <span>STAT // 0{idx + 1}</span>
                  {metric.href ? (
                    <span className="inline-flex items-center gap-0.5 text-[#3CE8FF]">
                      {t.stats.view} <ArrowUpRight className="h-3 w-3" />
                    </span>
                  ) : (
                    <span
                      className={`h-1.5 w-6 chamfer-pill ${
                        metric.accent === 'gold'
                          ? 'bg-[#F2B749]'
                          : metric.accent === 'cyan'
                          ? 'bg-[#3CE8FF]'
                          : 'bg-[#E11D38]'
                      }`}
                    />
                  )}
                </div>

                <div className={`font-display mt-5 text-4xl font-bold tracking-tight md:text-5xl ${VALUE_COLOR[metric.accent]}`}>
                  {metric.value}
                </div>

                <div className="mt-3">
                  <div className="font-display text-sm font-semibold tracking-[0.08em] text-white uppercase">
                    {localizedLabels[idx] || metric.label}
                  </div>
                  <div className="mt-1 text-xs text-[#8B95A9]">{metric.detail}</div>
                </div>
              </div>
            </ArmorCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
