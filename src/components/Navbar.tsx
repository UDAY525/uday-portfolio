import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Mail, Menu, X, FileText, Volume2, VolumeX, Globe, Check } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { ChamferLink, ChamferButton } from './Chamfer'
import { jumpToTopCleanly, jumpToSectionCleanly } from '../utils/scrollGuard'
import { ambientAudio } from '../utils/ambientAudio'
import { LANGUAGES } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'

export function Navbar() {
  const { t, lang, meta, setLang } = useLanguage()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [sfxOn, setSfxOn] = useState(true)
  const langRef = useRef<HTMLDivElement>(null)

  const navLinks = [
    { label: t.nav.identity, href: '#identity' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.stack, href: '#stack' },
    { label: t.nav.contact, href: '#contact' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    return ambientAudio.subscribe(setSfxOn)
  }, [])

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const toggleAudio = () => {
    ambientAudio.toggle()
  }

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    ambientAudio.play('nav')
    setOpen(false)
    const id = href.slice(1)
    if (id === 'identity') {
      jumpToTopCleanly()
    } else {
      jumpToSectionCleanly(id)
    }
  }

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-[70] px-3 pt-3 md:px-6 md:pt-4">
        <motion.div
          aria-hidden
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed top-0 right-0 left-0 z-[75] h-[2px] bg-gradient-to-r from-[#E11D38] via-[#F2B749] to-[#3CE8FF] shadow-[0_0_16px_rgba(60,232,255,0.6)]"
        />

        {/* IMPORTANT: clip-path lives on the absolute background layer (-z-10), NEVER
            on the parent wrapper, so the language dropdown NEVER gets clipped on scroll! */}
        <div className="relative mx-auto max-w-7xl">
          {scrolled && (
            <div
              aria-hidden
              className="chamfer-md pointer-events-none absolute inset-0 -z-10 bg-white/15 p-[1px] shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
            >
              <div className="chamfer-md-inner h-full w-full bg-[#080B11]/95 backdrop-blur-xl" />
            </div>
          )}

          <div
            className={`relative flex items-center justify-between transition-all duration-300 ${
              scrolled ? 'px-4 py-2.5 md:px-6' : 'px-2 py-2 md:px-4'
            }`}
          >
            {/* Brand Arc Emblem */}
            <a
              href="#identity"
              onClick={(e) => {
                e.preventDefault()
                ambientAudio.play('confirm')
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
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-mono-hud chamfer-btn px-3 py-1.5 text-[10.5px] font-medium tracking-[0.16em] text-[#A9B3C6] transition-all duration-200 hover:bg-white/6 hover:text-[#3CE8FF]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Language Switcher Dropdown (unclipped on ALL scroll positions!) */}
              <div ref={langRef} className="relative z-[90]">
                <ChamferButton
                  type="button"
                  aria-label="Change language"
                  aria-expanded={langOpen}
                  onClick={() => {
                    ambientAudio.play('nav')
                    setLangOpen((v) => !v)
                  }}
                  tone={langOpen ? 'gold' : 'subtle'}
                  innerClassName={`font-mono-hud gap-1.5 px-2.5 py-2 text-[10px] font-semibold tracking-[0.12em] ${
                    langOpen ? 'text-[#F2B749]' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  <Globe className="h-3.5 w-3.5 text-[#F2B749]" />
                  <span>{meta.short}</span>
                </ChamferButton>

                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.16 }}
                      className="chamfer-md absolute end-0 z-[100] mt-2 w-56 bg-[#F2B749]/45 p-[1px] shadow-[0_24px_60px_rgba(0,0,0,0.92)] backdrop-blur-2xl"
                    >
                      <div className="chamfer-md-inner grid max-h-80 grid-cols-1 gap-1 overflow-y-auto bg-[#090D15]/98 p-2">
                        {LANGUAGES.map((item) => {
                          const active = item.code === lang
                          return (
                            <button
                              key={item.code}
                              type="button"
                              onClick={() => {
                                setLang(item.code)
                                setLangOpen(false)
                                ambientAudio.play('inspect')
                              }}
                              className={`chamfer-btn flex cursor-pointer items-center justify-between px-3 py-2 text-left transition-colors ${
                                active
                                  ? 'bg-[#F2B749]/18 text-[#F2B749]'
                                  : 'text-[#CBD5E1] hover:bg-white/[0.08] hover:text-white'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="font-mono-hud w-5 text-[10px] font-bold opacity-80">
                                  {item.short}
                                </span>
                                <span className="text-xs font-medium">{item.nativeName}</span>
                              </div>
                              {active ? (
                                <Check className="h-3.5 w-3.5 text-[#F2B749]" />
                              ) : (
                                <span className="text-[10px] text-[#7D8AA0]">{item.englishName}</span>
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Robotic Click SFX Toggle */}
              <ChamferButton
                type="button"
                data-audio-toggle="true"
                onClick={toggleAudio}
                aria-label={sfxOn ? 'Mute robotic click sounds' : 'Enable robotic click sounds'}
                title={sfxOn ? 'Mute click SFX' : 'Enable click SFX'}
                tone={sfxOn ? 'cyan' : 'subtle'}
                className={sfxOn ? 'shadow-[0_0_16px_rgba(60,232,255,0.22)]' : ''}
                innerClassName={`font-mono-hud gap-1.5 px-2.5 py-2 text-[10px] font-semibold tracking-[0.12em] ${
                  sfxOn ? 'text-[#3CE8FF]' : 'text-[#8B95A9] hover:text-white'
                }`}
              >
                {sfxOn ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">SFX ON</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">SFX OFF</span>
                  </>
                )}
              </ChamferButton>

              <div className="hidden items-center gap-2 md:flex">
                <ChamferLink
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => ambientAudio.play('confirm')}
                  tone="gold"
                  className="hover:shadow-[0_0_20px_rgba(242,183,73,0.25)]"
                  innerClassName="font-mono-hud gap-1.5 px-3 py-2 text-[10.5px] font-medium tracking-[0.14em] text-[#F2B749]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {t.nav.resume}
                </ChamferLink>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="chamfer-btn font-mono-hud flex items-center gap-1.5 bg-gradient-to-r from-[#E11D38] to-[#B8142C] px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.14em] text-white shadow-[0_0_22px_rgba(225,29,56,0.35)] transition-all duration-200 hover:brightness-115 hover:shadow-[0_0_30px_rgba(225,29,56,0.55)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {t.nav.dropMail}
                </a>
              </div>

              {/* Mobile Menu Toggle */}
              <ChamferButton
                type="button"
                aria-label="Toggle navigation menu"
                onClick={() => {
                  ambientAudio.play('nav')
                  setOpen((v) => !v)
                }}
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
            className="chamfer-lg fixed top-20 right-4 left-4 z-[65] bg-white/15 p-[1px] backdrop-blur-2xl md:hidden"
          >
            <div className="chamfer-lg-inner bg-[#0A0E16]/98 p-5">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <ChamferLink
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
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
                    onClick={() => ambientAudio.play('confirm')}
                    tone="gold"
                    className="w-full"
                    innerClassName="font-mono-hud gap-1.5 px-3 py-3 text-[11px] font-medium tracking-[0.14em] text-[#F2B749]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {t.nav.resume}
                  </ChamferLink>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    onClick={() => ambientAudio.play('confirm')}
                    className="chamfer-btn font-mono-hud flex items-center justify-center gap-1.5 bg-[#E11D38] px-3 py-3 text-[11px] font-semibold tracking-[0.14em] text-white"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {t.nav.mailMe}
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
