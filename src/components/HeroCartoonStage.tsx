import { motion, AnimatePresence } from 'framer-motion'
import type { SnapIdentity } from '../data/portfolio'

interface HeroCartoonStageProps {
  identity: SnapIdentity
  triggerCount: number
}

const AURA_MAP = {
  gold: 'rgba(242, 183, 73, 0.24)',
  cyan: 'rgba(60, 232, 255, 0.24)',
  crimson: 'rgba(225, 29, 56, 0.26)',
}

const TAG_BORDER = {
  gold: 'rgba(242, 183, 73, 0.65)',
  cyan: 'rgba(60, 232, 255, 0.65)',
  crimson: 'rgba(225, 29, 56, 0.72)',
}

const TAG_TEXT = {
  gold: 'text-[#F2B749]',
  cyan: 'text-[#3CE8FF]',
  crimson: 'text-[#FF6B81]',
}

/**
 * Animated cartoon character showcase that transitions smoothly between
 * 5 unique custom illustrations matching each identity title.
 * Blends seamlessly onto #06070A with gentle idle levitation + soft aura.
 */
export function HeroCartoonStage({ identity, triggerCount }: HeroCartoonStageProps) {
  const isTextRight = identity.layout === 'text-right'

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Soft ambient aura tinted to the active identity */}
      <motion.div
        aria-hidden
        key={`aura-${identity.id}`}
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 0.85, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
        style={{ background: AURA_MAP[identity.accent] }}
      />

      {/* Character Illustration with smooth morph + gentle floating idle animation */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={identity.id}
          initial={{
            opacity: 0,
            scale: 0.9,
            x: isTextRight ? -38 : 38,
            y: 16,
            filter: 'blur(6px)',
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
            y: 0,
            filter: 'blur(0px)',
          }}
          exit={{
            opacity: 0,
            scale: 0.92,
            x: isTextRight ? 30 : -30,
            y: -14,
            filter: 'blur(6px)',
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center"
        >
          {/* Gentle continuous levitation loop so the cartoon feels alive! */}
          <motion.div
            animate={{ y: [-7, 7, -7] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            {/* True transparent RGBA WebP cutout blending natively over the page grid & ambient glow */}
            <motion.img
              key={`${identity.id}-${triggerCount}`}
              src={identity.image}
              alt={identity.imageAlt}
              initial={triggerCount > 0 ? { scale: 1.04 } : false}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-[31vh] max-h-[260px] w-auto object-contain drop-shadow-[0_14px_40px_rgba(0,0,0,0.45)] select-none sm:h-[38vh] sm:max-h-[340px] lg:h-[70vh] lg:max-h-[640px]"
            />

            {/* Floating Chamfered Role Highlight Badge */}
            <motion.div
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className={`pointer-events-none absolute hidden sm:block ${
                isTextRight ? 'right-2 bottom-6' : 'bottom-6 left-2'
              }`}
            >
              <span
                className="cb-frame chamfer-pill shadow-[0_12px_30px_rgba(0,0,0,0.65)]"
                style={{
                  '--cb-border': TAG_BORDER[identity.accent],
                  '--cb-bg': '#0A0E16',
                } as React.CSSProperties}
              >
                <span
                  className={`cb-inner chamfer-pill font-mono-hud gap-2 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] ${TAG_TEXT[identity.accent]}`}
                >
                  <span
                    className="h-1.5 w-1.5 animate-pulse"
                    style={{ backgroundColor: TAG_BORDER[identity.accent] }}
                  />
                  {identity.floatTag}
                </span>
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
