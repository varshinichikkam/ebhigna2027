'use client';

import { motion, useReducedMotion } from 'motion/react';

const SPARKLE_PARTICLES = [
  { id: 'sp-1', pos: 'top-[12%] left-[8%]', size: 'h-2 w-2', star: true, delay: 0, duration: 4.4 },
  { id: 'sp-2', pos: 'top-[24%] left-[44%]', size: 'h-1.5 w-1.5', star: false, delay: 1.1, duration: 5.0 },
  { id: 'sp-3', pos: 'top-[16%] right-[14%]', size: 'h-2 w-2', star: true, delay: 0.6, duration: 4.2 },
  { id: 'sp-4', pos: 'top-[48%] left-[18%]', size: 'h-1.5 w-1.5', star: false, delay: 1.9, duration: 5.4 },
  { id: 'sp-5', pos: 'top-[62%] right-[10%]', size: 'h-2 w-2', star: true, delay: 1.4, duration: 4.8 },
  { id: 'sp-6', pos: 'bottom-[18%] left-[32%]', size: 'h-1.5 w-1.5', star: false, delay: 0.4, duration: 4.6 },
  { id: 'sp-7', pos: 'bottom-[14%] right-[28%]', size: 'h-2 w-2', star: true, delay: 2.2, duration: 5.0 },
  { id: 'sp-8', pos: 'top-[36%] right-[36%]', size: 'h-1.5 w-1.5', star: false, delay: 0.9, duration: 5.6 },
  { id: 'sp-9', pos: 'top-[76%] left-[12%]', size: 'h-1.5 w-1.5', star: false, delay: 1.7, duration: 4.9 },
  { id: 'sp-10', pos: 'bottom-[28%] right-[16%]', size: 'h-1.5 w-1.5', star: false, delay: 2.5, duration: 5.3 },
];

export function GoldSectionDivider() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden py-0.5"
    >
      {/* Full-width metallic gold hairline with soft glow */}
      <div className="relative h-[1.5px] w-full bg-gradient-to-r from-transparent via-metallic-gold/90 to-transparent shadow-[0_0_12px_rgba(245,215,110,0.5)]">
        {/* Bright center highlight */}
        <div className="mx-auto h-full w-1/2 bg-gradient-to-r from-transparent via-gold-bright to-transparent" />

        {/* Subtle animated shimmer sweep along the divider */}
        {!shouldReduceMotion && (
          <motion.div
            animate={{ x: ['-40%', '140%'] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              repeatDelay: 2.5,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-gold-bright to-transparent opacity-90 blur-[1px]"
          />
        )}
      </div>

      {/* Subtle glowing center diamond node */}
      <motion.span
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.65, 1, 0.65], scale: [0.92, 1.12, 0.92] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold-bright shadow-[0_0_10px_rgba(245,215,110,0.95)]"
      />
    </div>
  );
}

export function GoldCornerAccents({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const shouldReduceMotion = useReducedMotion();
  const primaryGlow =
    variant === 'dark' ? 'bg-gold-bright/18' : 'bg-gold-bright/25';
  const secondaryGlow =
    variant === 'dark' ? 'bg-metallic-gold/15' : 'bg-metallic-gold/20';
  const lineClass =
    variant === 'dark'
      ? 'border-gold-bright/65 shadow-[0_0_10px_rgba(245,215,110,0.28)]'
      : 'border-metallic-gold/80 shadow-[0_0_10px_rgba(212,175,55,0.25)]';
  const innerLineClass =
    variant === 'dark' ? 'border-metallic-gold/40' : 'border-gold-bright/65';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle Breathing Corner Glows */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.55, 0.9, 0.55], scale: [1, 1.08, 1] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 8, repeat: Infinity, ease: 'easeInOut' }
        }
        className={`absolute -top-16 -left-16 h-48 w-48 rounded-full ${primaryGlow} blur-3xl`}
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.55, 0.9, 0.55], scale: [1.05, 0.96, 1.05] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 9.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className={`absolute -bottom-16 -right-16 h-48 w-48 rounded-full ${primaryGlow} blur-3xl`}
      />
      <div
        className={`absolute -top-20 -right-20 h-40 w-40 rounded-full ${secondaryGlow} blur-3xl`}
      />
      <div
        className={`absolute -bottom-20 -left-20 h-40 w-40 rounded-full ${secondaryGlow} blur-3xl`}
      />

      {/* Crisp Metallic Gold Edge Lines */}
      <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-metallic-gold/45 via-transparent to-metallic-gold/45" />
      <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-metallic-gold/45 via-transparent to-metallic-gold/45" />

      {/* Outer & Inner Thin Metallic Corner Hairlines */}
      <span
        className={`absolute top-4 left-4 h-8 w-8 border-t-[1.5px] border-l-[1.5px] ${lineClass} rounded-tl-sm`}
      />
      <span
        className={`absolute top-5.5 left-5.5 h-4 w-4 border-t border-l ${innerLineClass} rounded-tl-xs`}
      />

      <span
        className={`absolute top-4 right-4 h-8 w-8 border-t-[1.5px] border-r-[1.5px] ${lineClass} rounded-tr-sm`}
      />
      <span
        className={`absolute top-5.5 right-5.5 h-4 w-4 border-t border-r ${innerLineClass} rounded-tr-xs`}
      />

      <span
        className={`absolute bottom-4 left-4 h-8 w-8 border-b-[1.5px] border-l-[1.5px] ${lineClass} rounded-bl-sm`}
      />
      <span
        className={`absolute bottom-5.5 left-5.5 h-4 w-4 border-b border-l ${innerLineClass} rounded-bl-xs`}
      />

      <span
        className={`absolute bottom-4 right-4 h-8 w-8 border-b-[1.5px] border-r-[1.5px] ${lineClass} rounded-br-sm`}
      />
      <span
        className={`absolute bottom-5.5 right-5.5 h-4 w-4 border-b border-r ${innerLineClass} rounded-br-xs`}
      />
    </div>
  );
}

export function GoldSparkleField() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {SPARKLE_PARTICLES.map((particle) => (
        <motion.span
          key={particle.id}
          initial={shouldReduceMotion ? { opacity: 0.65 } : { opacity: 0.25, scale: 0.85 }}
          animate={
            shouldReduceMotion
              ? { opacity: 0.65 }
              : {
                  opacity: [0.25, 0.95, 0.3],
                  scale: [0.85, 1.35, 0.9],
                  y: [0, -7, 0],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: particle.duration,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          className={`absolute ${particle.pos} ${particle.size} flex items-center justify-center`}
        >
          <span className="h-full w-full rounded-full bg-gold-bright shadow-[0_0_12px_rgba(245,215,110,0.95)]" />
          {particle.star && (
            <>
              <span className="absolute h-3.5 w-px bg-gradient-to-b from-transparent via-gold-bright to-transparent" />
              <span className="absolute h-px w-3.5 bg-gradient-to-r from-transparent via-gold-bright to-transparent" />
            </>
          )}
        </motion.span>
      ))}
    </div>
  );
}

interface GoldEventCardProps {
  children: React.ReactNode;
  isActive?: boolean;
  onMouseEnter?: () => void;
  onFocus?: () => void;
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  className?: string;
}

export function GoldEventCard({
  children,
  isActive = false,
  onMouseEnter,
  onFocus,
  onClick,
  onKeyDown,
  className = '',
}: GoldEventCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={`group relative overflow-hidden rounded-xl border px-4 sm:px-5 transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green ${
        isActive
          ? 'border-metallic-gold bg-champagne-white/95 py-5 sm:py-6 shadow-[0_10px_28px_-8px_rgba(212,175,55,0.34),0_0_16px_rgba(245,215,110,0.2)] hover:border-gold-bright hover:shadow-[0_12px_34px_-6px_rgba(212,175,55,0.42),0_0_22px_rgba(245,215,110,0.28)]'
          : 'border-metallic-gold/50 bg-champagne-white/65 py-4 sm:py-5 shadow-[0_4px_16px_-8px_rgba(212,175,55,0.18)] hover:border-gold-bright hover:bg-champagne-white/95 hover:shadow-[0_12px_30px_-6px_rgba(212,175,55,0.36),0_0_18px_rgba(245,215,110,0.22)]'
      } ${className}`}
    >
      {/* Perimeter metallic-gold edge highlights */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-gold-bright to-transparent transition-opacity duration-300 ${
          isActive ? 'opacity-95 group-hover:opacity-100' : 'opacity-40 group-hover:opacity-100'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-metallic-gold to-transparent transition-opacity duration-300 ${
          isActive ? 'opacity-80 group-hover:opacity-100' : 'opacity-20 group-hover:opacity-90'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-4 left-0 w-px bg-gradient-to-b from-transparent via-gold-soft/80 to-transparent transition-opacity duration-300 ${
          isActive ? 'opacity-70 group-hover:opacity-100' : 'opacity-15 group-hover:opacity-85'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-4 right-0 w-px bg-gradient-to-b from-transparent via-gold-soft/80 to-transparent transition-opacity duration-300 ${
          isActive ? 'opacity-70 group-hover:opacity-100' : 'opacity-15 group-hover:opacity-85'
        }`}
      />

      {/* Delicate corner gold highlights */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 rounded-tl-[4px] border-t border-l border-gold-bright transition-opacity duration-300 ${
          isActive ? 'opacity-90 group-hover:opacity-100' : 'opacity-35 group-hover:opacity-95'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-tr-[4px] border-t border-r border-gold-bright transition-opacity duration-300 ${
          isActive ? 'opacity-90 group-hover:opacity-100' : 'opacity-35 group-hover:opacity-95'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 rounded-bl-[4px] border-b border-l border-metallic-gold transition-opacity duration-300 ${
          isActive ? 'opacity-80 group-hover:opacity-100' : 'opacity-25 group-hover:opacity-90'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 rounded-br-[4px] border-b border-r border-metallic-gold transition-opacity duration-300 ${
          isActive ? 'opacity-80 group-hover:opacity-100' : 'opacity-25 group-hover:opacity-90'
        }`}
      />

      {/* Subtle inner metallic rim transition */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset transition-all duration-300 ${
          isActive
            ? 'ring-gold-soft/50 group-hover:ring-gold-bright/70'
            : 'ring-metallic-gold/15 group-hover:ring-gold-bright/50'
        }`}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

interface GoldHoverCardProps {
  children: React.ReactNode;
  className?: string;
}

export function GoldHoverCard({ children, className = '' }: GoldHoverCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-metallic-gold/50 bg-champagne-white shadow-[0_6px_20px_-8px_rgba(212,175,55,0.2)] transition-all duration-300 ease-out hover:border-gold-bright hover:shadow-[0_12px_32px_-6px_rgba(212,175,55,0.36),0_0_18px_rgba(245,215,110,0.24)] ${className}`}
    >
      {/* Perimeter metallic-gold edge highlights */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-gold-bright to-transparent opacity-45 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-metallic-gold to-transparent opacity-25 transition-opacity duration-300 group-hover:opacity-90"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-4 left-0 w-px bg-gradient-to-b from-transparent via-gold-soft/75 to-transparent opacity-20 transition-opacity duration-300 group-hover:opacity-85"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-4 right-0 w-px bg-gradient-to-b from-transparent via-gold-soft/75 to-transparent opacity-20 transition-opacity duration-300 group-hover:opacity-85"
      />

      {/* Delicate corner gold highlights */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 rounded-tl-[4px] border-t border-l border-gold-bright opacity-40 transition-opacity duration-300 group-hover:opacity-95"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 rounded-tr-[4px] border-t border-r border-gold-bright opacity-40 transition-opacity duration-300 group-hover:opacity-95"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 rounded-bl-[4px] border-b border-l border-metallic-gold opacity-30 transition-opacity duration-300 group-hover:opacity-90"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 rounded-br-[4px] border-b border-r border-metallic-gold opacity-30 transition-opacity duration-300 group-hover:opacity-90"
      />

      {/* Subtle inner metallic rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-metallic-gold/15 transition-all duration-300 group-hover:ring-gold-bright/50"
      />
      {children}
    </div>
  );
}


