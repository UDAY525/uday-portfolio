import React from 'react'

export type ChamferShape = 'btn' | 'pill' | 'sm' | 'md' | 'lg'
export type ChamferTone = 'gold' | 'cyan' | 'crimson' | 'neutral' | 'subtle'

const OUTER_CLIP: Record<ChamferShape, string> = {
  btn: 'chamfer-btn',
  pill: 'chamfer-pill',
  sm: 'chamfer-sm',
  md: 'chamfer-md',
  lg: 'chamfer-lg',
}

const INNER_CLIP: Record<ChamferShape, string> = {
  btn: 'chamfer-btn-inner',
  pill: 'chamfer-pill',
  sm: 'chamfer-sm-inner',
  md: 'chamfer-md-inner',
  lg: 'chamfer-lg-inner',
}

const TONE_VARS: Record<ChamferTone, React.CSSProperties & Record<string, string>> = {
  gold: {
    '--cb-border': 'rgba(242, 183, 73, 0.52)',
    '--cb-border-hover': 'rgba(242, 183, 73, 1)',
    '--cb-bg': '#151109',
    '--cb-bg-hover': '#221B0B',
  },
  cyan: {
    '--cb-border': 'rgba(60, 232, 255, 0.52)',
    '--cb-border-hover': 'rgba(60, 232, 255, 1)',
    '--cb-bg': '#07161B',
    '--cb-bg-hover': '#0C242B',
  },
  crimson: {
    '--cb-border': 'rgba(225, 29, 56, 0.56)',
    '--cb-border-hover': 'rgba(255, 61, 87, 1)',
    '--cb-bg': '#1A0A0E',
    '--cb-bg-hover': '#280F16',
  },
  neutral: {
    '--cb-border': 'rgba(255, 255, 255, 0.18)',
    '--cb-border-hover': 'rgba(242, 183, 73, 0.9)',
    '--cb-bg': '#0C1018',
    '--cb-bg-hover': '#141517',
  },
  subtle: {
    '--cb-border': 'rgba(255, 255, 255, 0.12)',
    '--cb-border-hover': 'rgba(60, 232, 255, 0.55)',
    '--cb-bg': '#0A0E17',
    '--cb-bg-hover': '#101826',
  },
}

interface ChamferShellProps {
  shape?: ChamferShape
  tone?: ChamferTone
  className?: string
  innerClassName?: string
  children: React.ReactNode
  style?: React.CSSProperties
}

export function ChamferPill({
  tone = 'cyan',
  className = '',
  innerClassName = '',
  children,
}: ChamferShellProps) {
  return (
    <span
      style={TONE_VARS[tone]}
      className={`cb-frame ${OUTER_CLIP.pill} ${className}`}
    >
      <span
        className={`cb-inner ${INNER_CLIP.pill} font-mono-hud gap-2 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] ${innerClassName}`}
      >
        {children}
      </span>
    </span>
  )
}

interface ChamferLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  shape?: ChamferShape
  tone?: ChamferTone
  innerClassName?: string
}

export function ChamferLink({
  shape = 'btn',
  tone = 'neutral',
  className = '',
  innerClassName = '',
  style,
  children,
  ...rest
}: ChamferLinkProps) {
  return (
    <a
      {...rest}
      style={{ ...TONE_VARS[tone], ...style }}
      className={`cb-frame ${OUTER_CLIP[shape]} ${className}`}
    >
      <span className={`cb-inner ${INNER_CLIP[shape]} ${innerClassName}`}>
        {children}
      </span>
    </a>
  )
}

interface ChamferButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shape?: ChamferShape
  tone?: ChamferTone
  innerClassName?: string
}

export function ChamferButton({
  shape = 'btn',
  tone = 'neutral',
  className = '',
  innerClassName = '',
  style,
  children,
  ...rest
}: ChamferButtonProps) {
  return (
    <button
      {...rest}
      style={{ ...TONE_VARS[tone], ...style }}
      className={`cb-frame cursor-pointer ${OUTER_CLIP[shape]} ${className}`}
    >
      <span className={`cb-inner ${INNER_CLIP[shape]} ${innerClassName}`}>
        {children}
      </span>
    </button>
  )
}

export function ChamferBox({
  shape = 'sm',
  tone = 'subtle',
  className = '',
  innerClassName = '',
  style,
  children,
}: ChamferShellProps) {
  return (
    <div
      style={{ ...TONE_VARS[tone], ...style }}
      className={`cb-frame block w-full ${OUTER_CLIP[shape]} ${className}`}
    >
      <div className={`cb-inner block w-full ${INNER_CLIP[shape]} ${innerClassName}`}>
        {children}
      </div>
    </div>
  )
}
