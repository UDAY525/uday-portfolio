/**
 * Subtle, futuristic procedural ambient soundtrack powered by Web Audio API.
 * Zero external audio files, works offline, silky fade-in/fade-out, plus a
 * whisper-soft crystalline sub-pulse synced with the Iron Man snap.
 */

class AmbientAudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private running = false
  private chimeTimer: number | null = null
  private userMuted = false
  private oscillators: OscillatorNode[] = []

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
    }
    return this.ctx
  }

  public isPlaying(): boolean {
    return this.running
  }

  public isUserMuted(): boolean {
    return this.userMuted
  }

  public start(fromUserClick = false): boolean {
    if (fromUserClick) this.userMuted = false
    if (this.userMuted && !fromUserClick) return false

    const ctx = this.ensureContext()
    if (!ctx) return false

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }

    if (this.running && this.masterGain) {
      const now = ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
      this.masterGain.gain.linearRampToValueAtTime(0.22, now + 0.9)
      return true
    }

    const now = ctx.currentTime
    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, now)
    master.gain.linearRampToValueAtTime(0.22, now + 1.2)
    master.connect(ctx.destination)
    this.masterGain = master

    // Warm sweeping low-pass filter for futuristic space-lab depth
    const lpFilter = ctx.createBiquadFilter()
    lpFilter.type = 'lowpass'
    lpFilter.frequency.setValueAtTime(480, now)
    lpFilter.Q.setValueAtTime(1.8, now)
    lpFilter.connect(master)

    // Slow LFO modulating filter cutoff for breathing ambient evolution
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.type = 'sine'
    lfo.frequency.setValueAtTime(0.085, now) // ~12s smooth playful cycle
    lfoGain.gain.setValueAtTime(280, now)
    lfo.connect(lfoGain)
    lfoGain.connect(lpFilter.frequency)
    lfo.start(now)
    this.oscillators.push(lfo)

    // Ethereal D minor 9 / sus2 drone chord (deep futuristic cinema feel)
    const voices: { freq: number; type: OscillatorType; gain: number; detune: number }[] = [
      { freq: 73.42, type: 'sine', gain: 0.34, detune: -3 },     // D2 sub drone
      { freq: 73.42, type: 'triangle', gain: 0.08, detune: 5 },  // D2 shimmer
      { freq: 110.0, type: 'sine', gain: 0.2, detune: -4 },      // A2 fifth
      { freq: 164.81, type: 'triangle', gain: 0.09, detune: 6 }, // E3 ninth
      { freq: 174.61, type: 'sine', gain: 0.1, detune: -5 },     // F3 minor third
      { freq: 261.63, type: 'sine', gain: 0.06, detune: 4 },     // C4 airy seventh
    ]

    for (const v of voices) {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = v.type
      osc.frequency.setValueAtTime(v.freq, now)
      osc.detune.setValueAtTime(v.detune, now)
      g.gain.setValueAtTime(v.gain, now)
      osc.connect(g)
      g.connect(lpFilter)
      osc.start(now)
      this.oscillators.push(osc)
    }

    // Playful crystalline harmonic pings every 4.5-8s
    const chimeNotes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5] // C5 D5 E5 G5 A5 C6
    const scheduleChime = () => {
      if (!this.running || !this.ctx || !this.masterGain) return
      const delay = 4200 + Math.random() * 3800
      this.chimeTimer = window.setTimeout(() => {
        if (!this.running || !this.ctx || !this.masterGain) return
        const t = this.ctx.currentTime
        const osc = this.ctx.createOscillator()
        const g = this.ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(chimeNotes[Math.floor(Math.random() * chimeNotes.length)], t)
        g.gain.setValueAtTime(0.0001, t)
        g.gain.exponentialRampToValueAtTime(0.095, t + 0.06)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4)
        osc.connect(g)
        g.connect(this.masterGain)
        osc.start(t)
        osc.stop(t + 3.0)
        scheduleChime()
      }, delay)
    }

    this.running = true
    scheduleChime()
    return true
  }

  public mute(): void {
    this.userMuted = true
    if (this.chimeTimer) {
      window.clearTimeout(this.chimeTimer)
      this.chimeTimer = null
    }
    if (!this.ctx || !this.masterGain) {
      this.running = false
      return
    }
    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45)

    // Cleanly stop oscillators after fade-out
    const oldOsc = this.oscillators
    this.oscillators = []
    this.running = false
    window.setTimeout(() => {
      for (const o of oldOsc) {
        try {
          o.stop()
          o.disconnect()
        } catch {
          // already stopped
        }
      }
    }, 520)
  }

  public toggle(): boolean {
    if (this.running) {
      this.mute()
      return false
    }
    return this.start(true)
  }

  /** Soft crystalline sub-thump triggered when Tony snaps (only if audio is enabled) */
  public playSnapPulse(): void {
    if (!this.running || !this.ctx || !this.masterGain) return
    const t = this.ctx.currentTime

    // Soft resonant low sub drop
    const sub = this.ctx.createOscillator()
    const subG = this.ctx.createGain()
    sub.type = 'sine'
    sub.frequency.setValueAtTime(160, t)
    sub.frequency.exponentialRampToValueAtTime(42, t + 0.28)
    subG.gain.setValueAtTime(0.001, t)
    subG.gain.linearRampToValueAtTime(0.38, t + 0.015)
    subG.gain.exponentialRampToValueAtTime(0.0001, t + 0.45)
    sub.connect(subG)
    subG.connect(this.masterGain)
    sub.start(t)
    sub.stop(t + 0.5)

    // Playful futuristic transition chirp
    const hi = this.ctx.createOscillator()
    const hiG = this.ctx.createGain()
    hi.type = 'triangle'
    hi.frequency.setValueAtTime(660, t)
    hi.frequency.exponentialRampToValueAtTime(1320, t + 0.09)
    hiG.gain.setValueAtTime(0.001, t)
    hiG.gain.linearRampToValueAtTime(0.22, t + 0.01)
    hiG.gain.exponentialRampToValueAtTime(0.0001, t + 0.22)
    hi.connect(hiG)
    hiG.connect(this.masterGain)
    hi.start(t)
    hi.stop(t + 0.18)
  }
}

export const ambientAudio = new AmbientAudioEngine()
