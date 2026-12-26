/**
 * Zero-loop Robotic / Sci-Fi UI Sound Effects Synthesizer (Web Audio API).
 * NO constant background sound — produces crisp, playful, distinct robotic
 * one-shot sounds ONLY when the user clicks a CTA or interactive control.
 */

export type RobotSfxKind = 'confirm' | 'nav' | 'tab' | 'inspect' | 'toggle' | 'snap'

type Listener = (enabled: boolean) => void

class RobotAudioEngine {
  private ctx: AudioContext | null = null
  private enabled = true
  private listeners = new Set<Listener>()

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    listener(this.enabled)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private emit() {
    for (const l of this.listeners) l(this.enabled)
  }

  private getCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  public isEnabled(): boolean {
    return this.enabled
  }

  public toggle(): boolean {
    this.enabled = !this.enabled
    this.emit()
    // Play a power-up / power-down chirp to confirm toggle
    this.playRaw(this.enabled ? 'powerUp' : 'powerDown')
    return this.enabled
  }

  public play(kind: RobotSfxKind = 'confirm', stepIndex = 0): void {
    if (!this.enabled) return
    const ctx = this.getCtx()
    if (!ctx) return
    const t = ctx.currentTime

    switch (kind) {
      case 'confirm': {
        // Playful dual-tone robotic servo chirp
        this.tone(ctx, 'square', 440, 880, t, 0.065, 0.055, 1800)
        this.tone(ctx, 'triangle', 660, 1180, t + 0.055, 0.11, 0.09, 2600)
        break
      }
      case 'nav': {
        // Sleek cyber detent blip
        this.tone(ctx, 'triangle', 520, 740, t, 0.075, 0.08, 2200)
        this.tone(ctx, 'sine', 1040, 1040, t + 0.035, 0.06, 0.045)
        break
      }
      case 'tab': {
        // Mechanical rising robotic scale step across tabs
        const scale = [523.25, 587.33, 659.25, 783.99, 880.0]
        const base = scale[Math.abs(stepIndex) % scale.length]
        this.tone(ctx, 'square', base * 0.5, base, t, 0.05, 0.045, 1600)
        this.tone(ctx, 'sine', base * 1.5, base * 2, t + 0.04, 0.075, 0.055)
        break
      }
      case 'inspect': {
        // Holographic droid chime cascade
        this.tone(ctx, 'sine', 587.33, 587.33, t, 0.07, 0.06)
        this.tone(ctx, 'triangle', 880.0, 932.33, t + 0.045, 0.08, 0.06, 2800)
        this.tone(ctx, 'sine', 1318.5, 1396.9, t + 0.09, 0.13, 0.065)
        break
      }
      case 'snap': {
        // Expressive R2-style robotic wow-chirp for NEXT VIBE
        this.tone(ctx, 'sawtooth', 320, 1240, t, 0.09, 0.045, 1900)
        this.tone(ctx, 'triangle', 980, 620, t + 0.085, 0.08, 0.06, 2400)
        this.tone(ctx, 'sine', 1240, 1760, t + 0.15, 0.11, 0.055)
        break
      }
      case 'toggle': {
        this.playRaw(this.enabled ? 'powerUp' : 'powerDown')
        break
      }
    }
  }

  private playRaw(mode: 'powerUp' | 'powerDown'): void {
    const ctx = this.getCtx()
    if (!ctx) return
    const t = ctx.currentTime
    if (mode === 'powerUp') {
      this.tone(ctx, 'triangle', 320, 960, t, 0.11, 0.07, 2400)
      this.tone(ctx, 'sine', 960, 1440, t + 0.09, 0.09, 0.055)
    } else {
      this.tone(ctx, 'triangle', 760, 240, t, 0.12, 0.065, 1800)
    }
  }

  private tone(
    ctx: AudioContext,
    type: OscillatorType,
    startFreq: number,
    endFreq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    filterCutoff?: number,
  ): void {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(startFreq, startTime)
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + duration)
    }

    gain.gain.setValueAtTime(0.0001, startTime)
    gain.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(0.012, duration * 0.25))
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

    if (filterCutoff) {
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(filterCutoff, startTime)
      osc.connect(filter)
      filter.connect(gain)
    } else {
      osc.connect(gain)
    }

    gain.connect(ctx.destination)
    osc.start(startTime)
    osc.stop(startTime + duration + 0.02)
  }

  // Backward-compatible lightweight helpers
  public activateFromCTA(playPulse = false, kind: RobotSfxKind = 'confirm', step = 0): boolean {
    if (playPulse) this.play(kind, step)
    else this.play('nav')
    return this.enabled
  }

  public playSnapPulse(): void {
    this.play('snap')
  }
}

export const ambientAudio = new RobotAudioEngine()
