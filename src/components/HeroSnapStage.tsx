import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion'
import { ChevronDown, Sparkles, Github, Linkedin, ArrowUpRight } from 'lucide-react'
import { PROFILE, SNAP_IDENTITIES } from '../data/portfolio'
import { SnapCanvas } from './SnapCanvas'

const ACCENT_STYLES = {
  gold: {
    text: 'text-[#F2B749] text-glow-gold',
    badge: 'border-[#F2B749]/45 bg-[#F2B749]/10 text-[#F2B749]',
    flash: 'rgba(242, 183, 73, 0.24)',
    bar: 'bg-[#F2B749]',
    gradient: 'from-[#FFE9A6] via-[#F2B749] to-[#E11D38]',
  },
  cyan: {
    text: 'text-[#3CE8FF] text-glow-cyan',
    badge: 'border-[#3CE8FF]/45 bg-[#3CE8FF]/10 text-[#3CE8FF]',
    flash: 'rgba(60, 232, 255, 0.24)',
    bar: 'bg-[#3CE8FF]',
    gradient: 'from-[#D8FBFF] via-[#3CE8FF] to-[#3B82F6]',
  },
  crimson: {
    text: 'text-[#FF3D57] text-glow-crimson',
    badge: 'border-[#E11D38]/50 bg-[#E11D38]/12 text-[#FF6B81]',
    flash: 'rgba(225, 29, 56, 0.26)',
    bar: 'bg-[#E11D38]',
    gradient: 'from-[#FFB3BE] via-[#E11D38] to-[#F2B749]',
  },
}

export function HeroSnapStage() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [snapTrigger, setSnapTrigger] = useState(0)
  const [flashKey, setFlashKey] = useState(0)

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  })

  // Multi-layered parallax motion values driven directly by scroll
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const ringRotateA = useTransform(scrollYProgress, [0, 1], [0, 180])
  const ringRotateB = useTransform(scrollYProgress, [0, 1], [0, -140])
  const leftGauntletY = useTransform(scrollYProgress, [0, 0.5, 1], [20, -28, 12])
  const rightGauntletY = useTransform(scrollYProgress, [0, 0.5, 1], [-16, 26, -18])
  const leftGauntletX = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [-18, 8, -14, 10, -4])
  const rightGauntletX = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [18, -12, 10, -10, 4])
  const centerDepthY = useTransform(scrollYProgress, [0, 1], [10, -14])
  const progressRailWidth = useTransform(scrollYProgress, [0, 1], ['12%', '100%'])

  // Trigger discrete "SNAP" once every time scroll crosses an identity threshold
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = SNAP_IDENTITIES.length
    const idx = Math.min(count - 1, Math.max(0, Math.floor(latest * count)))
    if (idx !== activeIndex) {
      setActiveIndex(idx)
      setSnapTrigger((n) => n + 1)
      setFlashKey((n) => n + 1)
    }
  })

  const current = SNAP_IDENTITIES[activeIndex]
  const theme = ACCENT_STYLES[current.accent]

  const jumpToIdentity = (idx: number) => {
    const el = stageRef.current
    if (!el) return
    const scrollable = el.offsetHeight - window.innerHeight
    const targetProgress = (idx + 0.35) / SNAP_IDENTITIES.length
    window.scrollTo({
      top: el.offsetTop + scrollable * targetProgress,
      behavior: 'smooth',
    })
    if (idx === activeIndex) {
      setSnapTrigger((n) => n + 1)
      setFlashKey((n) => n + 1)
    }
  }

  const triggerManualSnap = () => {
    setSnapTrigger((n) => n + 1)
    setFlashKey((n) => n + 1)
  }

  const leftActive = current.activeSide === 'left' || current.activeSide === 'both'
  const rightActive = current.activeSide === 'right' || current.activeSide === 'both'

  return (
    <section
      id="identity"
      ref={stageRef}
      className="relative h-[460vh] w-full bg-[#06070A]"
    >
      {/* Sticky Viewport Theater */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* LAYER 0: Deep Parallax Engineering Grid & Atmospheric Vignette */}
        <motion.div
          aria-hidden
          style={{ y: gridY }}
          className="hud-grid-bg pointer-events-none absolute inset-[-12%] opacity-65"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(18,23,36,0.25) 0%, #06070A 82%)',
          }}
        />
        {/* Ambient corner aura glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 -left-24 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#E11D38]/14 blur-[120px] transition-opacity duration-500"
          style={{ opacity: leftActive ? 1 : 0.35 }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 -right-24 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#3CE8FF]/14 blur-[120px] transition-opacity duration-500"
          style={{ opacity: rightActive ? 1 : 0.35 }}
        />

        {/* LAYER 1: Multi-layered Counter-Rotating Arc Reactor Schematic Rings */}
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <motion.svg
            style={{ rotate: ringRotateA }}
            viewBox="0 0 800 800"
            className="h-[min(86vw,760px)] w-[min(86vw,760px)] opacity-22"
          >
            <circle cx="400" cy="400" r="340" fill="none" stroke="rgba(242,183,73,0.35)" strokeWidth="1" strokeDasharray="10 18" />
            <circle cx="400" cy="400" r="285" fill="none" stroke="rgba(60,232,255,0.28)" strokeWidth="1" strokeDasharray="60 20 8 20" />
            <path d="M400 20 L400 72 M400 728 L400 780 M20 400 L72 400 M728 400 L780 400" stroke="rgba(242,183,73,0.45)" strokeWidth="1.5" />
            <polygon points="400,60 694,230 694,570 400,740 106,570 106,230" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          </motion.svg>

          <motion.svg
            style={{ rotate: ringRotateB }}
            viewBox="0 0 600 600"
            className="absolute h-[min(62vw,520px)] w-[min(62vw,520px)] opacity-30"
          >
            <circle cx="300" cy="300" r="240" fill="none" stroke="rgba(225,29,56,0.4)" strokeWidth="1.5" strokeDasharray="36 16" />
            <circle cx="300" cy="300" r="196" fill="none" stroke="rgba(60,232,255,0.4)" strokeWidth="1" strokeDasharray="4 14" />
            <circle cx="300" cy="300" r="148" fill="none" stroke="rgba(242,183,73,0.35)" strokeWidth="0.9" strokeDasharray="90 30" />
          </motion.svg>
        </div>

        {/* Snap Kinetic Flash Pulse */}
        <AnimatePresence>
          {flashKey > 0 && (
            <motion.div
              key={flashKey}
              initial={{ opacity: 0.75, scale: 0.85 }}
              animate={{ opacity: 0, scale: 1.35 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${theme.flash} 0%, transparent 62%)`,
              }}
            />
          )}
        </AnimatePresence>

        {/* LAYER 2: Explosive Snap Particle & Shockwave Canvas */}
        <SnapCanvas
          snapTrigger={snapTrigger}
          accent={current.accent}
          side={current.activeSide}
        />

        {/* LAYER 3A: LEFT END — Crimson & Gold Iron Man Snap Gauntlet */}
        <motion.div
          style={{ x: leftGauntletX, y: leftGauntletY }}
          animate={{
            scale: leftActive ? [1.08, 1] : 0.94,
            opacity: leftActive ? 0.96 : 0.34,
            filter: leftActive
              ? 'brightness(1.12) saturate(1.18)'
              : 'brightness(0.55) saturate(0.7)',
          }}
          key={`left-${leftActive ? snapTrigger : 'idle'}`}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
          className="pointer-events-none absolute top-1/2 -left-24 z-10 w-[54vw] max-w-[640px] -translate-y-1/2 select-none sm:-left-20 md:-left-16 lg:-left-8 lg:w-[41vw]"
        >
          <img
            src="/assets/gauntlet-left.jpg"
            alt=""
            className="gauntlet-mask-left h-auto w-full object-contain mix-blend-screen"
          />
          {leftActive && (
            <div
              key={`l-ring-${snapTrigger}`}
              className="animate-snap-ring pointer-events-none absolute top-[46%] left-[56%] h-40 w-40 rounded-full border-2 border-[#F2B749]/80 shadow-[0_0_40px_rgba(242,183,73,0.7)]"
            />
          )}
        </motion.div>

        {/* LAYER 3B: RIGHT END — Gunmetal & Arc-Cyan Iron Man Snap Gauntlet */}
        <motion.div
          style={{ x: rightGauntletX, y: rightGauntletY }}
          animate={{
            scale: rightActive ? [1.08, 1] : 0.94,
            opacity: rightActive ? 0.96 : 0.34,
            filter: rightActive
              ? 'brightness(1.12) saturate(1.2)'
              : 'brightness(0.55) saturate(0.7)',
          }}
          key={`right-${rightActive ? snapTrigger : 'idle'}`}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
          className="pointer-events-none absolute top-1/2 -right-24 z-10 w-[54vw] max-w-[640px] -translate-y-1/2 select-none sm:-right-20 md:-right-16 lg:-right-8 lg:w-[41vw]"
        >
          <img
            src="/assets/gauntlet-right.jpg"
            alt=""
            className="gauntlet-mask-right h-auto w-full object-contain mix-blend-screen"
          />
          {rightActive && (
            <div
              key={`r-ring-${snapTrigger}`}
              className="animate-snap-ring pointer-events-none absolute top-[46%] left-[38%] h-40 w-40 rounded-full border-2 border-[#3CE8FF]/80 shadow-[0_0_40px_rgba(60,232,255,0.7)]"
            />
          )}
        </motion.div>

        {/* Radial center darkening scrim for razor-sharp typography legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(ellipse 46% 52% at 50% 50%, rgba(6,7,10,0.88) 0%, rgba(6,7,10,0.46) 66%, transparent 100%)',
          }}
        />

        {/* LAYER 4: CENTER STAGE — Snapping Identity Headline */}
        <motion.div
          style={{ y: centerDepthY }}
          className="relative z-30 mx-auto flex max-w-4xl flex-col items-center px-5 text-center"
        >
          {/* Top HUD sector tag */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + '-code'}
              initial={{ opacity: 0, y: -12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={`chamfer-pill font-mono-hud mb-5 inline-flex items-center gap-2 border px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] backdrop-blur-md ${theme.badge}`}
            >
              <span className={`h-1.5 w-1.5 animate-pulse ${theme.bar}`} />
              {current.code}
            </motion.div>
          </AnimatePresence>

          {/* Snapping Role Declaration */}
          <div className="min-h-[168px] sm:min-h-[200px] md:min-h-[235px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.14, filter: 'blur(8px)', y: 16 }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, scale: 0.9, filter: 'blur(6px)', y: -16 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <span className="font-mono-hud mb-2 text-xs font-semibold tracking-[0.42em] text-white/75 sm:text-sm md:text-base">
                  {current.prefix}
                </span>

                <h1
                  className={`font-display bg-gradient-to-b ${theme.gradient} bg-clip-text text-4xl leading-[0.95] font-bold tracking-[0.06em] text-transparent uppercase drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl lg:text-[5.25rem]`}
                >
                  {current.title}
                </h1>

                <p className="mt-5 max-w-md text-sm leading-relaxed text-[#CBD5E1]/92 sm:max-w-lg sm:text-base">
                  {current.subtitle}
                </p>

                {/* Micro telemetry tags */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="chamfer-sm font-mono-hud border border-white/12 bg-[#0B0F18]/80 px-3 py-1 text-[10px] tracking-[0.16em] text-[#CBD5E1] backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={triggerManualSnap}
              className="chamfer-btn font-mono-hud group flex cursor-pointer items-center gap-2 bg-gradient-to-r from-[#F2B749] via-[#E5A028] to-[#E11D38] px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] text-[#06070A] shadow-[0_0_28px_rgba(242,183,73,0.35)] transition-all duration-200 hover:scale-[1.04] hover:shadow-[0_0_40px_rgba(242,183,73,0.6)] active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
              SNAP AGAIN
            </button>

            <a
              href="#projects"
              className="chamfer-btn font-mono-hud flex items-center gap-1.5 border border-[#3CE8FF]/45 bg-[#3CE8FF]/10 px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#3CE8FF] backdrop-blur-md transition-all duration-200 hover:border-[#3CE8FF] hover:bg-[#3CE8FF]/20 hover:shadow-[0_0_24px_rgba(60,232,255,0.3)]"
            >
              VIEW ARMORY
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="chamfer-btn flex h-10 w-10 items-center justify-center border border-white/15 bg-white/5 text-white/80 backdrop-blur-md transition-all duration-200 hover:border-[#F2B749] hover:text-[#F2B749]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="chamfer-btn flex h-10 w-10 items-center justify-center border border-white/15 bg-white/5 text-white/80 backdrop-blur-md transition-all duration-200 hover:border-[#3CE8FF] hover:text-[#3CE8FF]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom Interactive Snap Sequence Rail */}
        <div className="absolute right-0 bottom-5 left-0 z-30 mx-auto flex max-w-4xl flex-col items-center gap-3 px-4 md:bottom-7">
          {/* Step dots / buttons */}
          <div className="chamfer-md flex w-full items-center justify-between gap-1 border border-white/10 bg-[#090D14]/82 p-1.5 backdrop-blur-xl sm:gap-2 sm:p-2">
            {SNAP_IDENTITIES.map((item, idx) => {
              const isActive = idx === activeIndex
              const label =
                idx === 0
                  ? 'UDAY'
                  : idx === 1
                  ? 'SOFTWARE'
                  : idx === 2
                  ? 'FRONT-END'
                  : idx === 3
                  ? 'BACK-END'
                  : 'FULL-STACK'
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToIdentity(idx)}
                  className={`chamfer-btn font-mono-hud relative flex-1 cursor-pointer px-1.5 py-2 text-[9px] font-semibold tracking-[0.14em] transition-all duration-200 sm:px-3 sm:text-[10px] sm:tracking-[0.18em] ${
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
                      className={`absolute right-2 bottom-0 left-2 h-[2px] ${ACCENT_STYLES[item.accent].bar}`}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Progress hairline & Scroll Cue */}
          <div className="flex w-full items-center justify-between gap-4">
            <div className="h-[2px] flex-1 overflow-hidden bg-white/10">
              <motion.div
                style={{ width: progressRailWidth }}
                className="h-full bg-gradient-to-r from-[#E11D38] via-[#F2B749] to-[#3CE8FF]"
              />
            </div>
            <div className="font-mono-hud flex shrink-0 items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#8B95A9]">
              <span>{activeIndex < SNAP_IDENTITIES.length - 1 ? 'SCROLL TO SNAP' : 'KEEP EXPLORING'}</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#F2B749]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
