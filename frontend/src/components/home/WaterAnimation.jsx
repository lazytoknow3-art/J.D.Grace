import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Droplets } from 'lucide-react';
import { useReducedMotion } from '@/hooks';

const floatingBadges = [
  {
    icon: ShieldCheck,
    label: 'ISO Certified',
    position: 'top-4 left-2 sm:top-6 sm:left-6',
    delay: 0,
  },
  {
    icon: Layers,
    label: 'PVC • CPVC • HDPE • GI',
    position: 'bottom-10 left-0 sm:bottom-12 sm:left-4',
    delay: 0.8,
  },
  {
    icon: Droplets,
    label: 'Leak-Proof Quality',
    position: 'top-1/2 -translate-y-1/2 right-0 sm:right-4',
    delay: 1.6,
  },
];

/**
 * Clean, minimal water droplet & concentric ripple hero animation.
 */
export default function WaterAnimation() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="relative w-full max-w-md mx-auto h-72 sm:h-80 lg:h-96 flex items-center justify-center select-none"
      aria-hidden="true"
    >
      {/* Soft ambient background glow */}
      <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-aqua-500/20 blur-3xl pointer-events-none" />

      {/* Concentric expanding ripple rings */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-aqua-300/35 pointer-events-none"
          initial={{ scale: 0.9, opacity: 0.5 }}
          animate={
            reducedMotion
              ? { scale: 1 + i * 0.35, opacity: 0.25 - i * 0.06 }
              : {
                  scale: [0.85, 1.85],
                  opacity: [0.55, 0],
                }
          }
          transition={{
            duration: 3.6,
            repeat: Infinity,
            delay: i * 1.2,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Subtle rotating outer dashed ring */}
      <motion.div
        className="absolute w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full border border-dashed border-white/15 pointer-events-none"
        animate={reducedMotion ? {} : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      />

      {/* Central glassmorphic emblem with floating water droplet */}
      <motion.div
        animate={reducedMotion ? {} : { y: [-8, 8, -8] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white/10 backdrop-blur-md border border-white/25 shadow-[0_0_40px_rgba(19,168,224,0.28)] flex items-center justify-center"
      >
        <svg
          viewBox="0 0 80 80"
          className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_6px_16px_rgba(19,168,224,0.45)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="dropletFill" x1="20%" y1="10%" x2="80%" y2="90%">
              <stop offset="0%" stopColor="#80D2F1" />
              <stop offset="50%" stopColor="#13A8E0" />
              <stop offset="100%" stopColor="#0B6586" />
            </linearGradient>
          </defs>
          {/* Smooth teardrop path */}
          <path
            d="M40 10C40 10 18 35.5 18 50C18 62.15 27.85 72 40 72C52.15 72 62 62.15 62 50C62 35.5 40 10 40 10Z"
            fill="url(#dropletFill)"
          />
          {/* Subtle highlight reflection */}
          <path
            d="M28 48C28 41.5 32.5 32.5 36.5 26.5"
            stroke="white"
            strokeOpacity="0.65"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="28" cy="54" r="2" fill="white" fillOpacity="0.65" />
        </svg>
      </motion.div>

      {/* Gentle floating glass pills */}
      {floatingBadges.map((badge) => {
        const Icon = badge.icon;
        return (
          <motion.div
            key={badge.label}
            animate={reducedMotion ? {} : { y: [-4, 4, -4] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              delay: badge.delay,
              ease: 'easeInOut',
            }}
            className={`absolute z-20 ${badge.position} flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium shadow-lg`}
          >
            <Icon className="w-3.5 h-3.5 text-aqua-300 shrink-0" />
            <span className="whitespace-nowrap">{badge.label}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
