/**
 * Coordinates smooth programmatic scrolling (Back to Top, Navbar logo,
 * section anchors, snap rail jumps) so the hero snap theater doesn't
 * fire 4-5 overlapping threshold animations while gliding past them.
 */

export interface ScrollJumpDetail {
  index: number
  silent: boolean
  targetY: number
}

export const SCROLL_JUMP_EVENT = 'uday:scroll-jump'

export function jumpToTopCleanly() {
  window.dispatchEvent(
    new CustomEvent<ScrollJumpDetail>(SCROLL_JUMP_EVENT, {
      detail: { index: 0, silent: true, targetY: 0 },
    }),
  )
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function jumpToHeroIdentity(index: number, targetY: number) {
  window.dispatchEvent(
    new CustomEvent<ScrollJumpDetail>(SCROLL_JUMP_EVENT, {
      detail: { index, silent: false, targetY },
    }),
  )
  window.scrollTo({ top: targetY, behavior: 'smooth' })
}

export function jumpToSectionCleanly(targetId: string) {
  const el = document.getElementById(targetId)
  if (!el) return
  const targetY = el.getBoundingClientRect().top + window.scrollY
  window.dispatchEvent(
    new CustomEvent<ScrollJumpDetail>(SCROLL_JUMP_EVENT, {
      detail: { index: targetId === 'identity' ? 0 : 4, silent: true, targetY },
    }),
  )
  el.scrollIntoView({ behavior: 'smooth' })
}
