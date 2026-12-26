import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { ChamferButton } from './Chamfer'
import { jumpToTopCleanly } from '../utils/scrollGuard'
import { useLanguage } from '../i18n/LanguageContext'
import { ambientAudio } from '../utils/ambientAudio'

export function Footer() {
  const { t } = useLanguage()

  const scrollToTop = () => {
    ambientAudio.play('nav')
    jumpToTopCleanly()
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#050609] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <div className="font-display text-sm font-bold tracking-[0.22em] text-white">
            {PROFILE.fullName.toUpperCase()}
          </div>
          <div className="font-mono-hud mt-1 text-[10px] tracking-[0.18em] text-[#6E7A90]">
            {t.footer.builtWith}
          </div>
        </div>

        <ChamferButton
          type="button"
          onClick={scrollToTop}
          tone="neutral"
          className="group"
          innerClassName="font-mono-hud gap-2 px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#CBD5E1] group-hover:text-[#F2B749]"
        >
          {t.footer.backToTop}
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </ChamferButton>
      </div>
    </footer>
  )
}
