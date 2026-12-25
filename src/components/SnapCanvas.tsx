import { useEffect, useRef } from 'react'

interface SnapCanvasProps {
  snapTrigger: number
  accent: 'gold' | 'cyan' | 'crimson'
  side: 'left' | 'right' | 'both'
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  life: number
  maxLife: number
  color: string
  spark: boolean
}

interface ShockRing {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
  color: string
  lineWidth: number
}

const PALETTES = {
  gold: ['#F2B749', '#FFE49E', '#E11D38', '#FFFFFF'],
  cyan: ['#3CE8FF', '#A8F6FF', '#F2B749', '#FFFFFF'],
  crimson: ['#E11D38', '#FF5C72', '#F2B749', '#FFFFFF'],
}

/**
 * Ambient embers + explosive shockwave burst canvas triggered whenever
 * an Iron Man gauntlet snaps on scroll threshold crossing or click.
 */
export function SnapCanvas({ snapTrigger, accent, side }: SnapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const ringsRef = useRef<ShockRing[]>([])
  const ambientRef = useRef<{ x: number; y: number; r: number; speed: number; alpha: number; color: string }[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Seed ambient floating titanium embers
    if (ambientRef.current.length === 0) {
      const colors = ['#F2B749', '#3CE8FF', '#E11D38', '#FFFFFF']
      for (let i = 0; i < 42; i++) {
        ambientRef.current.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          r: Math.random() * 1.8 + 0.5,
          speed: Math.random() * 0.4 + 0.12,
          alpha: Math.random() * 0.45 + 0.12,
          color: colors[i % colors.length],
        })
      }
    }

    let raf = 0
    const render = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      // Ambient embers drifting upward
      for (const a of ambientRef.current) {
        a.y -= a.speed
        a.x += Math.sin(a.y * 0.01) * 0.25
        if (a.y < -10) {
          a.y = h + 10
          a.x = Math.random() * w
        }
        ctx.save()
        ctx.globalAlpha = a.alpha
        ctx.fillStyle = a.color
        ctx.shadowColor = a.color
        ctx.shadowBlur = 8
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // Shockwave rings
      for (let i = ringsRef.current.length - 1; i >= 0; i--) {
        const ring = ringsRef.current[i]
        ring.radius += (ring.maxRadius - ring.radius) * 0.11 + 2.5
        ring.alpha *= 0.91
        ring.lineWidth = Math.max(0.5, ring.lineWidth * 0.94)

        ctx.save()
        ctx.globalAlpha = ring.alpha
        ctx.strokeStyle = ring.color
        ctx.lineWidth = ring.lineWidth
        ctx.shadowColor = ring.color
        ctx.shadowBlur = 22
        ctx.beginPath()
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()

        if (ring.alpha < 0.02 || ring.radius >= ring.maxRadius) {
          ringsRef.current.splice(i, 1)
        }
      }

      // Burst particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i]
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.96
        p.vy *= 0.96
        p.vy += 0.04
        p.life += 1
        const ratio = 1 - p.life / p.maxLife
        if (ratio <= 0) {
          particlesRef.current.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.globalAlpha = ratio * p.alpha
        ctx.strokeStyle = p.color
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 12
        if (p.spark) {
          ctx.lineWidth = p.size
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x - p.vx * 3.2, p.y - p.vy * 3.2)
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * ratio, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // Trigger explosion on snapTrigger increment
  useEffect(() => {
    if (snapTrigger === 0) return
    const w = window.innerWidth
    const h = window.innerHeight
    const palette = PALETTES[accent]

    const origins: { x: number; y: number; dir: number }[] = []
    if (side === 'left' || side === 'both') {
      origins.push({ x: w * 0.22, y: h * 0.5, dir: 1 })
    }
    if (side === 'right' || side === 'both') {
      origins.push({ x: w * 0.78, y: h * 0.5, dir: -1 })
    }

    for (const origin of origins) {
      // Primary & secondary shockwave rings
      ringsRef.current.push({
        x: origin.x,
        y: origin.y,
        radius: 14,
        maxRadius: Math.min(w, h) * 0.44,
        alpha: 0.9,
        color: palette[0],
        lineWidth: 4,
      })
      ringsRef.current.push({
        x: origin.x,
        y: origin.y,
        radius: 4,
        maxRadius: Math.min(w, h) * 0.28,
        alpha: 0.8,
        color: '#FFFFFF',
        lineWidth: 2,
      })

      // Sparks shooting predominantly inward toward center title
      const count = side === 'both' ? 38 : 56
      for (let i = 0; i < count; i++) {
        const spread = (Math.random() - 0.5) * Math.PI * 1.45
        const speed = Math.random() * 14 + 4
        const bias = Math.random() < 0.65 ? origin.dir : Math.random() < 0.5 ? 1 : -1
        const angle = bias === 1 ? spread : Math.PI + spread
        particlesRef.current.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2.2 + 0.8,
          alpha: 0.95,
          life: 0,
          maxLife: Math.floor(Math.random() * 28 + 24),
          color: palette[i % palette.length],
          spark: i % 3 !== 0,
        })
      }
    }
  }, [snapTrigger, accent, side])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  )
}
