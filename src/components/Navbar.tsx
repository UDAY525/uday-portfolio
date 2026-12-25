import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Mail, Menu, X, FileText, Volume2, VolumeX } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { ChamferLink, ChamferButton } from './Chamfer'
import { jumpToTopCleanly, jumpToSectionCleanly } from '../utils/scrollGuard'
import { ambientAudio } from '../utils/ambientAudio'

const NAV_LINKS = [
  { label: 'IDENTITY', href: '#identity' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'TECH STACK', href: '#stack' },
  { label: 'CONTACT', href: '#contact' },
]

export function Navbar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [audioOn, setAudioOn] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Gentle autoplay unlock on first intentional click (if user hasn't explicitly muted)
  useEffect(() => {
    const unlock = (e: Event) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('[data-audio-toggle="true"]')) return
      if (!ambientAudio.isPlaying() && !ambientAudio.isUserMuted()) {
        const started = ambientAudio.start(false)
        if (started) setAudioOn(true)
      }
      window.removeEventListener('pointerdown', unlock)
    }
    window.addEventListener('pointerdown', unlock, { passive: true })
    return () => window.removeEventListener('pointerdown', unlock)
  }, [])

  const toggleAudio = () => {
    const nowPlaying = ambientAudio.toggle()
    setAudioOn(nowPlaying)
  }

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
        <motion.div
          aria-hidden
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed top-0 right-0 left-0 z-50 h-[2px] bg-gradient-to-r from-[#E11D38] via-[#F2B749] to-[#3CE8FF] shadow-[0_0_16px_rgba(60,232,255,0.6)]"
        />

        <div
          className={`mx-auto max-w-7xl transition-all duration-300 ${
            scrolled
              ? 'chamfer-md bg-white/14 p-[1px] shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
              : ''
          }`}
        >
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled
                ? 'chamfer-md-inner bg-[#080B11]/94 px-4 py-2.5 backdrop-blur-xl md:px-6'
                : 'px-2 py-2 md:px-4'
            }`}
          >
            {/* Brand Arc Emblem */}
            <a
              href="#identity"
              onClick={(e) => {
                e.preventDefault()
                jumpToTopCleanly()
              }}
              className="group flex items-center gap-2.5 sm:gap-3"
            >
              <div className="relative flex h-9 w-9 items-center justify-center">
                <svg viewBox="0 0 40 40" className="h-9 w-9">
                  <polygon
                    points="20,2 36,11 36,29 20,38 4,29 4,11"
                    fill="rgba(60,232,255,0.08)"
                    stroke="#3CE8FF"
                    strokeWidth="1.5"
                    className="transition-all duration-300 group-hover:stroke-[#F2B749]"
                  />
                  <polygon
                    points="20,9 30,15 30,25 20,31 10,25 10,15"
                    fill="rgba(225,29,56,0.2)"
                    stroke="#F2B749"
                    strokeWidth="1.2"
                  />
                  <circle cx="20" cy="20" r="3.5" fill="#3CE8FF" className="animate-pulse" />
                </svg>
              </div>
              <div className="leading-none">
                <div className="font-display text-sm font-bold tracking-[0.22em] text-white">
                  {PROFILE.shortName}
                  <span className="text-[#F2B749]">//</span>
                  <span className="text-[#3CE8FF]">525</span>
                </div>
                <div className="font-mono-hud mt-0.5 text-[10px] tracking-[0.18em] text-[#8B95A9]">
                  MK-85 PORTFOLIO
                </div>
              </div>
            </a>

            {/* Desktop Links */}
            <nav className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    const id = link.href.slice(1)
                    if (id === 'identity') {
                      jumpToTopCleanly()
                    } else {
                      jumpToSectionCleanly(id)
                    }
                  }}
                  className="font-mono-hud chamfer-btn px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#A9B3C6] transition-all duration-200 hover:bg-white/6 hover:text-[#3CE8FF]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Actions (including Ambient Audio / Mute CTA on BOTH desktop & mobile!) */}
            <div className="flex items-center gap-2">
              <ChamferButton
                type="button"
                data-audio-toggle="true"
                onClick={toggleAudio}
                aria-label={audioOn ? 'Mute ambient music' : 'Play futuristic ambient music'}
                title={audioOn ? 'Mute ambient audio' : 'Play ambient audio'}
                tone={audioOn ? 'cyan' : 'subtle'}
                className={audioOn ? 'shadow-[0_0_18px_rgba(60,232,255,0.28)]' : ''}
                innerClassName={`font-mono-hud gap-1.5 px-2.5 py-2 text-[10px] font-semibold tracking-[0.14em] sm:px-3 ${
                  audioOn ? 'text-[#3CE8FF]' : 'text-[#9AA5B8] hover:text-white'
                }`}
              >
                {audioOn ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">AUDIO ON</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">MUTE</span>
                  </>
                )}
              </ChamferButton>

              <div className="hidden items-center gap-2 md:flex">
                <ChamferLink
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noreferrer"
                  tone="gold"
                  className="hover:shadow-[0_0_20px_rgba(242,183,73,0.25)]"
                  innerClassName="font-mono-hud gap-1.5 px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] text-[#F2B749]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  RESUME
                </ChamferLink>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    jumpToSectionCleanly('contact')
                  }}
                  className="chamfer-btn font-mono-hud flex items-center gap-1.5 bg-gradient-to-r from-[#E11D38] to-[#B8142C] px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-white shadow-[0_0_22px_rgba(225,29,56,0.35)] transition-all duration-200 hover:brightness-115 hover:shadow-[0_0_30px_rgba(225,29,56,0.55)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  DROP MAIL
                </a>
              </div>

              {/* Mobile Menu Toggle */}
              <ChamferButton
                type="button"
                aria-label="Toggle navigation menu"
                onClick={() => setOpen((v) => !v)}
                tone="neutral"
                className="h-9 w-9 md:hidden"
                innerClassName="text-white"
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </ChamferButton>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="chamfer-lg fixed top-20 right-4 left-4 z-40 bg-white/15 p-[1px] backdrop-blur-2xl md:hidden"
          >
            <div className="chamfer-lg-inner bg-[#0A0E16]/98 p-5">
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <ChamferLink
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      setOpen(false)
                      const id = link.href.slice(1)
                      if (id === 'identity') {
                        jumpToTopCleanly()
                      } else {
                        jumpToSectionCleanly(id)
                      }
                    }}
                    tone="subtle"
                    className="w-full"
                    innerClassName="font-mono-hud justify-start px-4 py-3 text-xs tracking-[0.2em] text-white hover:text-[#3CE8FF]"
                  >
                    {link.label}
                  </ChamferLink>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <ChamferLink
                    href={PROFILE.resume}
                    target="_blank"
                    rel="noreferrer"
                    tone="gold"
                    className="w-full"
                    innerClassName="font-mono-hud gap-1.5 px-3 py-3 text-[11px] font-medium tracking-[0.14em] text-[#F2B749]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    RESUME
                  </ChamferLink>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="chamfer-btn font-mono-hud flex items-center justify-center gap-1.5 bg-[#E11D38] px-3 py-3 text-[11px] font-semibold tracking-[0.14em] text-white"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    MAIL ME
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
