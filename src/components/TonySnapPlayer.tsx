import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface TonySnapPlayerProps {
  snapTrigger: number
  accent: 'gold' | 'cyan' | 'crimson'
  onManualSnap?: () => void
}

const FRAME_W = 420
const FRAME_H = 442
const COLS = 6
const TOTAL_FRAMES = 18 // 0..17 (power surge crimson -> green -> blue -> eyes straight ahead)
const IDLE_FRAME = 17 // Iconic eyes-forward frame showing face, glowing Arc Reactor, torso & raised gauntlet

const AURA_COLORS = {
  gold: 'rgba(242, 183, 73, 0.24)',
  cyan: 'rgba(60, 232, 255, 0.22)',
  crimson: 'rgba(225, 29, 56, 0.24)',
}

/**
 * Tall, borderless, full-torso Iron Man cutout player.
 * Rests on the commanding eyes-forward frame showing face, glowing cyan
 * Arc Reactor, armored torso, and raised Infinity Gauntlet. Plays the full
 * energy-surge animation ONCE on every scroll crossing or click.
 */
export function TonySnapPlayer({ snapTrigger, accent, onManualSnap }: TonySnapPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const spriteRef = useRef<HTMLImageElement | null>(null)
  const rafRef = useRef<number>(0)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current
    const sprite = spriteRef.current
    if (!canvas || !sprite) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const col = frameIndex % COLS
    const row = Math.floor(frameIndex / COLS)
    ctx.clearRect(0, 0, FRAME_W, FRAME_H)
    ctx.drawImage(
      sprite,
      col * FRAME_W,
      row * FRAME_H,
      FRAME_W,
      FRAME_H,
      0,
      0,
      FRAME_W,
      FRAME_H,
    )
  }

  useEffect(() => {
    const img = new Image()
    img.src = '/assets/tony-body-sprite.webp'
    img.onload = () => {
      spriteRef.current = img
      setReady(true)
      drawFrame(IDLE_FRAME)
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Play the full power-surge animation ONCE per snapTrigger increment
  useEffect(() => {
    if (!ready || snapTrigger === 0) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    setPlaying(true)
    const start = performance.now()
    const duration = 950

    const step = (now: number) => {
      const elapsed = now - start
      if (elapsed < duration) {
        const progress = elapsed / duration
        const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES))
        drawFrame(frameIdx)
        rafRef.current = requestAnimationFrame(step)
      } else {
        drawFrame(IDLE_FRAME)
        setPlaying(false)
      }
    }

    rafRef.current = requestAnimationFrame(step)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [snapTrigger, ready])

  return (
    <motion.div
      onClick={onManualSnap}
      role="button"
      tabIndex={0}
      aria-label="Trigger Iron Man energy snap animation"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onManualSnap?.()
        }
      }}
      animate={{
        scale: playing ? [1, 1.03, 1] : 1,
      }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full w-full cursor-pointer items-end justify-center lg:items-center lg:justify-end focus:outline-none"
    >
      {/* Calm ambient atmospheric aura behind Tony */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 -z-10 rounded-full blur-[110px] transition-all duration-700"
        style={{
          background: AURA_COLORS[accent],
          opacity: playing ? 0.9 : 0.48,
        }}
      />

      {/* Full-height desktop torso cutout, cleanly scaled on mobile */}
      <canvas
        ref={canvasRef}
        width={FRAME_W}
        height={FRAME_H}
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 46% 50% at 52% 52%, #000 40%, rgba(0,0,0,0.65) 62%, transparent 92%)',
          maskImage:
            'radial-gradient(ellipse 46% 50% at 52% 52%, #000 40%, rgba(0,0,0,0.65) 62%, transparent 92%)',
        }}
        className="h-[30vh] max-h-[250px] w-auto object-contain select-none sm:h-[38vh] sm:max-h-[340px] lg:h-[82vh] lg:max-h-[760px]"
      />
    </motion.div>
  )
}
