import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

type Accent = 'crimson' | 'gold' | 'cyan'

interface ArmorCardProps {
  children: React.ReactNode
  accent?: Accent
  className?: string
  innerClassName?: string
  onClick?: () => void
  chamfer?: 'lg' | 'md' | 'notch'
  tiltStrength?: number
}

const ACCENT_MAP: Record<
  Accent,
  { border: string; glow: string; spot: string; bracket: string; edge: string }
> = {
  crimson: {
    border: 'rgba(225, 29, 56, 0.72)',
    glow: 'rgba(225, 29, 56, 0.26)',
    spot: 'rgba(225, 29, 56, 0.20)',
    bracket: '#E11D38',
    edge: 'from-[#E11D38]/70 via-[#F2B749]/40 to-[#E11D38]/15',
  },
  gold: {
    border: 'rgba(242, 183, 73, 0.72)',
    glow: 'rgba(242, 183, 73, 0.25)',
    spot: 'rgba(242, 183, 73, 0.19)',
    bracket: '#F2B749',
    edge: 'from-[#F2B749]/75 via-[#E11D38]/35 to-[#3CE8FF]/20',
  },
  cyan: {
    border: 'rgba(60, 232, 255, 0.72)',
    glow: 'rgba(60, 232, 255, 0.26)',
    spot: 'rgba(60, 232, 255, 0.20)',
    bracket: '#3CE8FF',
    edge: 'from-[#3CE8FF]/75 via-[#F2B749]/30 to-[#3CE8FF]/15',
  },
}

/**
 * Architectural chamfered card with huge cutting-edge hover effects:
 * - 3D perspective magnetic tilt
 * - Cursor-tracking specular border & radial spotlight
 * - Diagonal metallic sheen sweep
 * - Expanding corner reticle lock-on brackets
 * - Inner Z-depth lift on hover
 */
export function ArmorCard({
  children,
  accent = 'cyan',
  className = '',
  innerClassName = '',
  onClick,
  chamfer = 'notch',
  tiltStrength = 9,
}: ArmorCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 260, damping: 22, mass: 0.6 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [tiltStrength, -tiltStrength]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-tiltStrength, tiltStrength]), springConfig)

  const chamferClass =
    chamfer === 'lg' ? 'chamfer-lg' : chamfer === 'md' ? 'chamfer-md' : 'chamfer-notch'

  const theme = ACCENT_MAP[accent]

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    mouseX.set(px - 0.5)
    mouseY.set(py - 0.5)
    setCursor({ x: px * 100, y: py * 100 })
  }

  const handleMouseLeave = () => {
    setHovered(false)
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div className={`perspective-1200 group relative ${className}`}>
      {/* Corner reticle lock-on brackets that snap outward on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-2 -left-2 z-20 h-4 w-4 border-t-2 border-l-2 opacity-0 transition-all duration-300 ease-out group-hover:-top-1.5 group-hover:-left-1.5 group-hover:h-6 group-hover:w-6 group-hover:opacity-100"
        style={{ borderColor: theme.bracket }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -bottom-2 z-20 h-4 w-4 border-r-2 border-b-2 opacity-0 transition-all duration-300 ease-out group-hover:-right-1.5 group-hover:-bottom-1.5 group-hover:h-6 group-hover:w-6 group-hover:opacity-100"
        style={{ borderColor: theme.bracket }}
      />

      {/* Ambient under-glow */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-2 -z-10 ${chamferClass} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
        style={{ background: theme.glow }}
      />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{ rotateX, rotateY }}
        whileTap={onClick ? { scale: 0.985 } : undefined}
        className={`preserve-3d relative h-full w-full p-[1.5px] transition-shadow duration-300 ${chamferClass} ${
          onClick ? 'cursor-pointer' : ''
        }`}
      >
        {/* Base chamfered border gradient */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 ${chamferClass} bg-white/[0.10] transition-opacity duration-300`}
        />

        {/* Cursor-tracking high-energy border flare */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 ${chamferClass} transition-opacity duration-300`}
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${cursor.x}% ${cursor.y}%, ${theme.border}, transparent 68%)`,
          }}
        />

        {/* Inner armor plate */}
        <div
          className={`armor-sheen relative flex h-full w-full flex-col overflow-hidden ${chamferClass} bg-[#0C1018]/92 backdrop-blur-xl ${innerClassName}`}
        >
          {/* Subtle top specular strip */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${theme.edge} opacity-50 transition-opacity duration-300 group-hover:opacity-100`}
          />

          {/* Cursor-tracking inner volumetric spotlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(360px circle at ${cursor.x}% ${cursor.y}%, ${theme.spot}, transparent 60%)`,
            }}
          />

          {/* Subtle micro grid texture inside card */}
          <div
            aria-hidden
            className="hud-grid-fine pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-45"
          />

          {/* Scanline shimmer on hover */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            <div
              className="scanline-bar h-16 w-full"
              style={{
                background: `linear-gradient(180deg, transparent, ${theme.spot}, transparent)`,
              }}
            />
          </div>

          {/* Content lifted slightly in 3D space */}
          <div
            className="relative z-10 flex h-full w-full flex-col transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
            style={{ transform: 'translateZ(20px)' }}
          >
            {children}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
