import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#050609] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <div className="font-display text-sm font-bold tracking-[0.22em] text-white">
            {PROFILE.fullName.toUpperCase()}
          </div>
          <div className="font-mono-hud mt-1 text-[10px] tracking-[0.18em] text-[#6E7A90]">
            ENGINEERED WITH REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="chamfer-btn font-mono-hud group inline-flex cursor-pointer items-center gap-2 border border-white/15 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#CBD5E1] transition-all duration-200 hover:border-[#F2B749] hover:text-[#F2B749]"
        >
          BACK TO TOP
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  )
}
