import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion'
import { ChevronDown, Sparkles, Github, Linkedin, ArrowUpRight } from 'lucide-react'
import { SiLeetcode } from 'react-icons/si'
import { PROFILE, SNAP_IDENTITIES } from '../data/portfolio'
import { SnapCanvas } from './SnapCanvas'
import { HeroCartoonStage } from './HeroCartoonStage'
import { ChamferLink, ChamferPill } from './Chamfer'
import {
  SCROLL_JUMP_EVENT,
  jumpToHeroIdentity,
  jumpToSectionCleanly,
  type ScrollJumpDetail,
} from '../utils/scrollGuard'
import { ambientAudio } from '../utils/ambientAudio'
import { useLanguage } from '../i18n/LanguageContext'

const ACCENT_STYLES = {
  gold: {
    pillTone: 'gold' as const,
    text: 'text-[#F2B749]',
    flash: 'rgba(242, 183, 73, 0.16)',
    bar: 'bg-[#F2B749]',
    gradient: 'from-[#FFE9A6] via-[#F2B749] to-[#E11D38]',
  },
  cyan: {
    pillTone: 'cyan' as const,
    text: 'text-[#3CE8FF]',
    flash: 'rgba(60, 232, 255, 0.16)',
    bar: 'bg-[#3CE8FF]',
    gradient: 'from-[#D8FBFF] via-[#3CE8FF] to-[#3B82F6]',
  },
  crimson: {
    pillTone: 'crimson' as const,
    text: 'text-[#FF6B81]',
    flash: 'rgba(225, 29, 56, 0.18)',
    bar: 'bg-[#E11D38]',
    gradient: 'from-[#FFB3BE] via-[#E11D38] to-[#F2B749]',
  },
}

interface ScrollLock {
  targetY: number
  deadline: number
}

export function HeroSnapStage() {
  const { t } = useLanguage()
  const stageRef = useRef<HTMLDivElement>(null)
  const activeIndexRef = useRef(0)
  const lastSnapAtRef = useRef(0)
  const scrollLockRef = useRef<ScrollLock | null>(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const [snapTrigger, setSnapTrigger] = useState(0)
  const [flashKey, setFlashKey] = useState(0)
  const [scrollPct, setScrollPct] = useState(0)

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  })

  // Calm multi-layered parallax depth
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], [8, -14])
  const artParallaxY = useTransform(scrollYProgress, [0, 0.5, 1], [16, -20, 12])
  const progressRailWidth = useTransform(scrollYProgress, [0, 1], ['12%', '100%'])
  const telemetryFillHeight = useTransform(scrollYProgress, [0, 1], ['10%', '100%'])

  // Preload all 5 hero cartoon illustrations so transitions are instant & silky
  useEffect(() => {
    for (const item of SNAP_IDENTITIES) {
      const img = new Image()
      img.src = item.image
    }
  }, [])

  // Programmatic smooth-scroll jump guard (prevents overlapping animations on Back to Top / Nav clicks)
  useEffect(() => {
    const onJump = (e: Event) => {
      const { index, silent, targetY } = (e as CustomEvent<ScrollJumpDetail>).detail
      scrollLockRef.current = {
        targetY,
        deadline: performance.now() + 1800,
      }
      activeIndexRef.current = index
      setActiveIndex(index)
      if (index === 0) setScrollPct(0)

      if (silent) return
      lastSnapAtRef.current = performance.now()
      setSnapTrigger((n) => n + 1)
      setFlashKey((n) => n + 1)
    }

    window.addEventListener(SCROLL_JUMP_EVENT, onJump)
    return () => window.removeEventListener(SCROLL_JUMP_EVENT, onJump)
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollPct(Math.round(Math.min(1, Math.max(0, latest)) * 100))

    const lock = scrollLockRef.current
    if (lock) {
      const arrived = Math.abs(window.scrollY - lock.targetY) < 18
      const expired = performance.now() > lock.deadline
      if (arrived || expired) {
        scrollLockRef.current = null
      } else {
        return
      }
    }

    const count = SNAP_IDENTITIES.length
    const idx = Math.min(count - 1, Math.max(0, Math.floor(latest * count)))
    if (idx !== activeIndexRef.current) {
      const now = performance.now()
      activeIndexRef.current = idx
      setActiveIndex(idx)
      if (now - lastSnapAtRef.current > 240) {
        lastSnapAtRef.current = now
        setSnapTrigger((n) => n + 1)
        setFlashKey((n) => n + 1)
      }
    }
  })

  const current = SNAP_IDENTITIES[activeIndex]
  const currentCopy = t.hero.slides[activeIndex] || current
  const theme = ACCENT_STYLES[current.accent]
  const isTextRight = current.layout === 'text-right'

  const handleRailJump = (idx: number) => {
    ambientAudio.play('tab', idx)
    const el = stageRef.current
    if (!el) return
    const scrollable = el.offsetHeight - window.innerHeight
    const targetY = el.offsetTop + scrollable * ((idx + 0.35) / SNAP_IDENTITIES.length)
    jumpToHeroIdentity(idx, targetY)
  }

  const triggerPulse = () => {
    ambientAudio.play('snap')
    lastSnapAtRef.current = performance.now()
    setSnapTrigger((n) => n + 1)
    setFlashKey((n) => n + 1)
  }

  return (
    <section
      id="identity"
      ref={stageRef}
      className="relative h-[460vh] w-full bg-[#06070A]"
    >
      {/* Sticky Viewport Theater */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* LAYER 0: Deep Parallax Engineering Grid & Soft Atmosphere */}
        <motion.div
          aria-hidden
          style={{ y: gridY }}
          className="hud-grid-bg pointer-events-none absolute inset-[-12%] opacity-48"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: isTextRight
              ? 'radial-gradient(ellipse 68% 58% at 32% 48%, rgba(22,28,44,0.34) 0%, #06070A 80%)'
              : 'radial-gradient(ellipse 68% 58% at 68% 48%, rgba(22,28,44,0.34) 0%, #06070A 80%)',
          }}
        />

        {/* Quiet Quantitative HUD Hairlines & Right-Edge Depth Meter */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
          <div className="absolute inset-x-0 top-[14%] h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
          <div className="absolute inset-x-0 bottom-[16%] h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
          <div className="absolute top-0 bottom-0 left-[50%] w-px bg-gradient-to-b from-transparent via-white/[0.045] to-transparent" />

          <div className="absolute top-1/2 end-6 flex -translate-y-1/2 flex-col items-end gap-2">
            <span className="font-mono-hud text-[9px] tracking-[0.22em] text-[#8B95A9]/75">
              SEC // {String(scrollPct).padStart(3, '0')}%
            </span>
            <div className="relative h-36 w-[2px] overflow-hidden bg-white/10">
              <motion.div
                style={{ height: telemetryFillHeight }}
                className="w-full bg-gradient-to-b from-[#E11D38] via-[#F2B749] to-[#3CE8FF]"
              />
            </div>
            <div className="font-mono-hud flex flex-col items-end gap-0.5 text-[9px] tracking-[0.16em] text-[#6E7A90]">
              {SNAP_IDENTITIES.map((it, i) => (
                <span
                  key={it.id}
                  className={i === activeIndex ? `${theme.text} font-semibold` : 'opacity-45'}
                >
                  0{i + 1}
                </span>
              ))}
            </div>
          </div>

          <div className="font-mono-hud absolute bottom-28 start-6 hidden flex-col gap-1 text-[9px] tracking-[0.2em] text-[#6E7A90]/70 xl:flex">
            <span>LAT 17.3850° N</span>
            <span>LON 78.4867° E</span>
            <span className={theme.text}>SYS // NOMINAL</span>
          </div>
        </div>

        {/* Transition Pulse Flash */}
        <AnimatePresence>
          {flashKey > 0 && (
            <motion.div
              key={flashKey}
              initial={{ opacity: 0.6, scale: 0.88 }}
              animate={{ opacity: 0, scale: 1.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background: `radial-gradient(circle at ${isTextRight ? '32%' : '68%'} 48%, ${theme.flash} 0%, transparent 62%)`,
              }}
            />
          )}
        </AnimatePresence>

        {/* LAYER 2: Ambient Embers + Transition Spark Burst */}
        <SnapCanvas snapTrigger={snapTrigger} accent={current.accent} />

        {/* VARIED 2-COLUMN HERO (Alternates Left/Right Setup per Title!) */}
        <div className="relative z-30 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 pt-[78px] pb-[92px] sm:px-6 sm:pt-24 sm:pb-28 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6 lg:pt-14 lg:pb-24">
          {/* Identity Content Column (alternates side per identity on desktop!) */}
          <motion.div
            style={{ y: contentParallaxY }}
            className={`flex flex-col items-center text-center transition-all duration-300 lg:col-span-6 lg:items-start lg:text-left ${
              isTextRight ? 'lg:order-2 lg:pl-8' : 'lg:order-1 lg:pr-4'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id + '-code'}
                initial={{ opacity: 0, y: -10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mb-3 sm:mb-5"
              >
                <ChamferPill tone={theme.pillTone} innerClassName={theme.text}>
                  <span className={`h-1.5 w-1.5 animate-pulse ${theme.bar}`} />
                  {current.code}
                </ChamferPill>
              </motion.div>
            </AnimatePresence>

            <div className="flex min-h-[126px] w-full flex-col items-center justify-center sm:min-h-[175px] lg:min-h-[225px] lg:items-start">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: isTextRight ? 28 : -28, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: isTextRight ? -22 : 22, filter: 'blur(6px)' }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center lg:items-start"
                >
                  <span className="font-mono-hud mb-1.5 text-[11px] font-semibold tracking-[0.4em] text-white/75 sm:mb-2 sm:text-sm md:text-base">
                    {currentCopy.prefix}
                  </span>

                  <h1
                    className={`font-display bg-gradient-to-b ${theme.gradient} bg-clip-text text-3xl leading-[0.95] font-bold tracking-[0.05em] text-transparent uppercase drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)] sm:text-5xl md:text-6xl xl:text-[4.65rem]`}
                  >
                    {currentCopy.title}
                  </h1>

                  <p className="mt-3 max-w-md text-xs leading-relaxed text-[#CBD5E1]/92 sm:mt-4 sm:max-w-lg sm:text-base">
                    {currentCopy.subtitle}
                  </p>

                  <div className="mt-3.5 hidden flex-wrap items-center justify-center gap-2 sm:mt-5 sm:flex lg:justify-start">
                    {current.tags.map((tag) => (
                      <span
                        key={tag}
                        className="cb-frame chamfer-sm"
                        style={{
                          '--cb-border': 'rgba(255,255,255,0.16)',
                          '--cb-bg': '#0B0F18',
                        } as React.CSSProperties}
                      >
                        <span className="cb-inner chamfer-sm-inner font-mono-hud px-3 py-1 text-[10px] tracking-[0.16em] text-[#CBD5E1]">
                          {tag}
                        </span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CTAs + GitHub, LinkedIn & LeetCode Links */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-3 lg:justify-start">
              <button
                type="button"
                onClick={triggerPulse}
                className="chamfer-btn font-mono-hud group flex cursor-pointer items-center gap-2 bg-gradient-to-r from-[#F2B749] via-[#E5A028] to-[#E11D38] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#06070A] shadow-[0_0_28px_rgba(242,183,73,0.35)] transition-all duration-200 hover:scale-[1.04] hover:shadow-[0_0_40px_rgba(242,183,73,0.6)] active:scale-95 sm:px-5 sm:py-2.5 sm:text-[11px]"
              >
                <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
                {t.hero.nextVibe}
              </button>

              <ChamferLink
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  ambientAudio.play('confirm')
                  jumpToSectionCleanly('projects')
                }}
                tone="cyan"
                className="hover:shadow-[0_0_24px_rgba(60,232,255,0.32)]"
                innerClassName="font-mono-hud gap-1.5 px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#3CE8FF] sm:px-5 sm:py-2.5 sm:text-[11px]"
              >
                {t.hero.viewArmory}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </ChamferLink>

              <div className="flex items-center gap-2">
                <ChamferLink
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => ambientAudio.play('inspect')}
                  aria-label="GitHub profile"
                  title="GitHub — UDAY525"
                  tone="neutral"
                  className="h-9 w-9 sm:h-10 sm:w-10"
                  innerClassName="text-white/85 hover:text-[#F2B749]"
                >
                  <Github className="h-4 w-4" />
                </ChamferLink>
                <ChamferLink
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => ambientAudio.play('inspect')}
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  tone="subtle"
                  className="h-9 w-9 sm:h-10 sm:w-10"
                  innerClassName="text-white/85 hover:text-[#3CE8FF]"
                >
                  <Linkedin className="h-4 w-4" />
                </ChamferLink>
                <ChamferLink
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => ambientAudio.play('inspect')}
                  aria-label="LeetCode profile"
                  title={`LeetCode — ${PROFILE.leetcodeStats.total} Solved`}
                  tone="gold"
                  className="h-9 w-9 sm:h-10 sm:w-10"
                  innerClassName="text-[#FFA116] hover:text-white"
                >
                  <SiLeetcode className="h-4 w-4" />
                </ChamferLink>
              </div>
            </div>
          </motion.div>

          {/* Animated Cartoon Scene Column (distinct artwork per role + alternates side!) */}
          <motion.div
            style={{ y: artParallaxY }}
            className={`flex min-h-0 flex-1 w-full items-center justify-center lg:col-span-6 lg:h-full ${
              isTextRight ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <HeroCartoonStage identity={current} triggerCount={snapTrigger} />
          </motion.div>
        </div>

        {/* Bottom Interactive Section Rail */}
        <div className="absolute right-0 bottom-5 left-0 z-30 mx-auto flex max-w-4xl flex-col items-center gap-2.5 px-3 sm:px-4 md:bottom-7 md:gap-3">
          <div className="chamfer-md w-full bg-white/14 p-[1px] backdrop-blur-xl">
            <div className="chamfer-md-inner flex w-full items-center justify-between gap-1 bg-[#090D14]/94 p-1.5 sm:gap-2 sm:p-2">
              {SNAP_IDENTITIES.map((item, idx) => {
                const isActive = idx === activeIndex
                const label = t.hero.rail[idx] || item.title
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleRailJump(idx)}
                    className={`chamfer-btn font-mono-hud relative flex-1 cursor-pointer whitespace-nowrap px-1 py-2 text-[8px] font-semibold tracking-[0.06em] transition-all duration-200 sm:px-3 sm:text-[10px] sm:tracking-[0.18em] ${
                      isActive
                        ? 'bg-white/12 text-white'
                        : 'text-[#8B95A9] hover:bg-white/5 hover:text-white/90'
                    }`}
                  >
                    <span className="mr-1 hidden opacity-60 sm:inline">0{idx + 1}</span>
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="activeSnapBar"
                        className={`absolute right-1.5 bottom-0 left-1.5 h-[2px] sm:right-2 sm:left-2 ${ACCENT_STYLES[item.accent].bar}`}
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex w-full items-center justify-between gap-4">
            <div className="h-[2px] flex-1 overflow-hidden bg-white/10">
              <motion.div
                style={{ width: progressRailWidth }}
                className="h-full bg-gradient-to-r from-[#E11D38] via-[#F2B749] to-[#3CE8FF]"
              />
            </div>
            <div className="font-mono-hud flex shrink-0 items-center gap-1.5 text-[9px] tracking-[0.2em] text-[#8B95A9] sm:text-[10px]">
              <span>{activeIndex < SNAP_IDENTITIES.length - 1 ? t.hero.scrollExplore : t.hero.keepScrolling}</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#F2B749]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
