import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Mail,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  FileText,
  Phone,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'
import { SiLeetcode } from 'react-icons/si'
import { PROFILE } from '../data/portfolio'
import { ArmorCard } from './ArmorCard'
import { ChamferButton, ChamferPill, ChamferBox } from './Chamfer'
import { useLanguage } from '../i18n/LanguageContext'
import { ambientAudio } from '../utils/ambientAudio'

export function ContactComms() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [launched, setLaunched] = useState(false)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  })

  const auraY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  const copyEmail = async () => {
    ambientAudio.play('inspect')
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    ambientAudio.play('confirm')
    const finalSubject = subject.trim() || `Portfolio Inquiry from ${name.trim() || 'a visitor'}`
    const bodyLines = [
      message.trim() || 'Hi Uday, I checked out your portfolio and would love to connect!',
      '',
      '—',
      name.trim() ? `Name: ${name.trim()}` : '',
      senderEmail.trim() ? `Reply-to: ${senderEmail.trim()}` : '',
    ].filter(Boolean)

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      finalSubject,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`

    window.location.href = mailtoUrl
    setLaunched(true)
    setTimeout(() => setLaunched(false), 3500)
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Calm ambient parallax backdrop (no distracting spinning rings) */}
      <motion.div
        aria-hidden
        style={{ y: auraY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="hud-grid-bg absolute inset-[-10%] opacity-30" />
        <div className="absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3CE8FF]/8 blur-[150px]" />
        <div className="absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full bg-[#E11D38]/8 blur-[140px]" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col items-start md:items-center md:text-center"
        >
          <ChamferPill tone="cyan" innerClassName="text-[#3CE8FF]">
            {t.contact.badge}
          </ChamferPill>
          <h2 className="font-display mt-5 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl md:text-6xl">
            {t.contact.titleA}{' '}
            <span className="bg-gradient-to-r from-[#E11D38] via-[#F2B749] to-[#3CE8FF] bg-clip-text text-transparent">
              {t.contact.titleB}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9AA5B8] sm:text-base">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Coordinates */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <ArmorCard accent="gold" chamfer="notch" tiltStrength={7}>
              <div className="p-6 sm:p-7">
                <div className="font-mono-hud text-[10px] tracking-[0.22em] text-[#F2B749]">
                  {t.contact.primaryDispatch}
                </div>
                <div className="font-display mt-2 text-2xl font-bold text-white">
                  {PROFILE.displayName}
                </div>
                <div className="mt-1 text-sm text-[#9AA5B8]">
                  {PROFILE.currentRole} · {PROFILE.currentCompany}
                </div>

                {/* Email Copy / Launch Box with unbroken chamfered border */}
                <ChamferBox
                  shape="sm"
                  tone="subtle"
                  className="mt-6"
                  style={{ '--cb-bg': '#070A10', '--cb-border': 'rgba(255,255,255,0.12)' } as React.CSSProperties}
                  innerClassName="p-4"
                >
                  <div className="font-mono-hud text-[10px] tracking-[0.18em] text-[#8B95A9]">
                    {t.contact.emailLabel}
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1.5 block text-sm font-medium break-all text-[#3CE8FF] transition-colors hover:text-white"
                  >
                    {PROFILE.email}
                  </a>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      onClick={() => ambientAudio.play('confirm')}
                      className="chamfer-btn font-mono-hud inline-flex items-center gap-1.5 bg-[#E11D38] px-3.5 py-2 text-[10px] font-semibold tracking-[0.16em] text-white transition-all hover:brightness-115"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {t.contact.openMailApp}
                    </a>
                    <ChamferButton
                      type="button"
                      onClick={copyEmail}
                      tone="neutral"
                      innerClassName="font-mono-hud gap-1.5 px-3.5 py-2 text-[10px] font-semibold tracking-[0.16em] text-[#CBD5E1] hover:text-[#F2B749]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#3CE8FF]" />
                          {t.contact.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {t.contact.copyEmail}
                        </>
                      )}
                    </ChamferButton>
                  </div>
                </ChamferBox>

                {/* Secondary info */}
                <div className="mt-5 space-y-3 text-sm text-[#A9B4C7]">
                  <a
                    href={`tel:${PROFILE.phone.replace(/[^0-9+]/g, '')}`}
                    className="flex items-center gap-3 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-[#F2B749]" />
                    <span className="font-mono-hud text-xs tracking-[0.1em]">{PROFILE.phone}</span>
                  </a>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#3CE8FF]" />
                    <span className="font-mono-hud text-xs tracking-[0.1em]">{PROFILE.location}</span>
                  </div>
                </div>
              </div>
            </ArmorCard>

            {/* Social / Profile Links (GitHub, LinkedIn, LeetCode, Resume) */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="chamfer-md group block bg-white/14 p-[1px] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F2B749]/80 hover:shadow-[0_0_25px_rgba(242,183,73,0.22)]"
              >
                <div className="chamfer-md-inner flex flex-col items-center justify-center gap-2 bg-[#0C1018]/98 p-3.5 text-center">
                  <Github className="h-5 w-5 text-[#CBD5E1] transition-colors group-hover:text-[#F2B749]" />
                  <span className="font-mono-hud inline-flex items-center gap-0.5 text-[9.5px] tracking-[0.14em] text-[#9AA5B8] group-hover:text-white">
                    GITHUB <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="chamfer-md group block bg-white/14 p-[1px] transition-all duration-300 hover:-translate-y-1 hover:bg-[#3CE8FF]/80 hover:shadow-[0_0_25px_rgba(60,232,255,0.22)]"
              >
                <div className="chamfer-md-inner flex flex-col items-center justify-center gap-2 bg-[#0C1018]/98 p-3.5 text-center">
                  <Linkedin className="h-5 w-5 text-[#CBD5E1] transition-colors group-hover:text-[#3CE8FF]" />
                  <span className="font-mono-hud inline-flex items-center gap-0.5 text-[9.5px] tracking-[0.14em] text-[#9AA5B8] group-hover:text-white">
                    LINKEDIN <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="chamfer-md group block bg-white/14 p-[1px] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFA116]/90 hover:shadow-[0_0_25px_rgba(255,161,22,0.26)]"
              >
                <div className="chamfer-md-inner flex flex-col items-center justify-center gap-2 bg-[#0C1018]/98 p-3.5 text-center">
                  <SiLeetcode className="h-5 w-5 text-[#FFA116] transition-transform group-hover:scale-110" />
                  <span className="font-mono-hud inline-flex items-center gap-0.5 text-[9.5px] tracking-[0.14em] text-[#9AA5B8] group-hover:text-white">
                    LEETCODE <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="chamfer-md group block bg-white/14 p-[1px] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E11D38]/85 hover:shadow-[0_0_25px_rgba(225,29,56,0.24)]"
              >
                <div className="chamfer-md-inner flex flex-col items-center justify-center gap-2 bg-[#0C1018]/98 p-3.5 text-center">
                  <FileText className="h-5 w-5 text-[#CBD5E1] transition-colors group-hover:text-[#FF5C72]" />
                  <span className="font-mono-hud inline-flex items-center gap-0.5 text-[9.5px] tracking-[0.14em] text-[#9AA5B8] group-hover:text-white">
                    RESUME <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Interactive Mail Composer */}
          <div className="lg:col-span-7">
            <ArmorCard accent="cyan" chamfer="notch" tiltStrength={4}>
              <form onSubmit={handleSubmit} className="flex h-full flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="font-mono-hud flex items-center justify-between text-[10px] tracking-[0.22em] text-[#3CE8FF]">
                    <span>{t.contact.composerTag}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#8B95A9]">
                      <span className="h-1.5 w-1.5 animate-pulse bg-[#3CE8FF]" />
                      {t.contact.ready}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-2xl font-bold text-white">
                    {t.contact.sendTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#8B95A9]">
                    {t.contact.sendSub}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="font-mono-hud mb-1.5 block text-[10px] tracking-[0.18em] text-[#9AA5B8]">
                        {t.contact.nameLabel}
                      </label>
                      <div className="chamfer-sm bg-white/14 p-[1px] transition-colors focus-within:bg-[#3CE8FF]">
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Tony Stark"
                          className="chamfer-sm-inner w-full bg-[#070A10] px-4 py-3 text-sm text-white placeholder-[#525D73] outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-mono-hud mb-1.5 block text-[10px] tracking-[0.18em] text-[#9AA5B8]">
                        {t.contact.emailInputLabel}
                      </label>
                      <div className="chamfer-sm bg-white/14 p-[1px] transition-colors focus-within:bg-[#3CE8FF]">
                        <input
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="chamfer-sm-inner w-full bg-[#070A10] px-4 py-3 text-sm text-white placeholder-[#525D73] outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="font-mono-hud mb-1.5 block text-[10px] tracking-[0.18em] text-[#9AA5B8]">
                      {t.contact.subjectLabel}
                    </label>
                    <div className="chamfer-sm bg-white/14 p-[1px] transition-colors focus-within:bg-[#F2B749]">
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Full-Stack Role / Collaboration"
                        className="chamfer-sm-inner w-full bg-[#070A10] px-4 py-3 text-sm text-white placeholder-[#525D73] outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="font-mono-hud mb-1.5 block text-[10px] tracking-[0.18em] text-[#9AA5B8]">
                      {t.contact.messageLabel}
                    </label>
                    <div className="chamfer-sm bg-white/14 p-[1px] transition-colors focus-within:bg-[#E11D38]">
                      <textarea
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Hey Uday, I saw your portfolio and wanted to chat about..."
                        className="chamfer-sm-inner block w-full resize-none bg-[#070A10] px-4 py-3 text-sm text-white placeholder-[#525D73] outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="chamfer-btn font-mono-hud group inline-flex cursor-pointer items-center gap-2 bg-gradient-to-r from-[#E11D38] via-[#F2B749] to-[#3CE8FF] px-6 py-3 text-xs font-bold tracking-[0.2em] text-[#06070A] shadow-[0_0_30px_rgba(242,183,73,0.28)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(60,232,255,0.4)] active:scale-95"
                  >
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    {t.contact.launchBtn}
                  </button>

                  {launched && (
                    <span className="font-mono-hud text-[11px] tracking-[0.14em] text-[#3CE8FF]">
                      {t.contact.draftOpened}
                    </span>
                  )}
                </div>
              </form>
            </ArmorCard>
          </div>
        </div>
      </div>
    </section>
  )
}
