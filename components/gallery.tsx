'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ROW_ONE_IMAGES, ROW_TWO_IMAGES } from '@/lib/galleryStore';
import {
  GoldCornerAccents,
  GoldSectionDivider,
  GoldSparkleField,
} from '@/components/goldEffects';

export default function Gallery() {
  const shouldReduceMotion = useReducedMotion();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="gallery"
      className="relative w-full overflow-hidden bg-warm-ivory"
    >
      <GoldSectionDivider />

      {/* Ambient Metallic-Gold Lines, Light Streak & Sparkles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [30, -35, 30],
                  opacity: [0.16, 0.3, 0.16],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 22, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute top-[22%] -left-1/4 h-24 w-[140%] rotate-6 bg-gradient-to-r from-transparent via-gold-bright/20 to-transparent blur-2xl"
        />

        <svg
          viewBox="0 0 1440 640"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full opacity-65"
        >
          <defs>
            <linearGradient id="galleryGoldTrail" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C6922E" stopOpacity="0" />
              <stop offset="28%" stopColor="#D4AF37" stopOpacity="0.4" />
              <stop offset="55%" stopColor="#F5D76E" stopOpacity="0.68" />
              <stop offset="82%" stopColor="#E8C77A" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#C6922E" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -60 180 C 290 80, 620 270, 1020 140 C 1220 75, 1360 95, 1500 145"
            stroke="url(#galleryGoldTrail)"
            strokeWidth="1.15"
            opacity="0.5"
          />
          <path
            d="M -40 530 C 340 420, 740 580, 1140 430 C 1300 370, 1400 375, 1500 405"
            stroke="url(#galleryGoldTrail)"
            strokeWidth="1"
            opacity="0.42"
          />
          <motion.path
            d="M -60 180 C 290 80, 620 270, 1020 140 C 1220 75, 1360 95, 1500 145"
            stroke="url(#galleryGoldTrail)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="170 720"
            animate={
              shouldReduceMotion
                ? undefined
                : { strokeDashoffset: [0, 890] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 19, repeat: Infinity, ease: 'linear' }
            }
          />
        </svg>

        <GoldCornerAccents />
        <GoldSparkleField />
      </div>

      <div className="relative z-10 py-14 sm:py-20">
        {/* Header & Nostalgic Description */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-bold tracking-tight text-deep-emerald-green">
            Memories &amp; Gallery
          </h2>
          <div
            aria-hidden="true"
            className="mt-3 h-px w-28 bg-gradient-to-r from-metallic-gold via-gold-bright to-transparent"
          />
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-green/90">
            Every edition of Strides and Ebhigna has been stitched
            together by late-night code sprints, spontaneous laughter between
            rounds, and the spark of seeing bold ideas come alive on stage.
            Revisit the moments, friendships, and creative milestones that
            inspire what we build next.
          </p>
        </div>
      </div>

      {/* Two-row animated scrolling gallery */}
      <div className="mt-10 sm:mt-12 space-y-5 sm:space-y-6">
        {/* Row 1: Left to Right */}
        <div className="w-full overflow-hidden">
          <motion.div
            className="flex w-max items-center"
            animate={shouldReduceMotion ? undefined : { x: ['-50%', '0%'] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 36, ease: 'linear', repeat: Infinity }
            }
          >
            {[0, 1].map((loopIndex) => (
              <div
                key={`row1-${loopIndex}`}
                className="flex shrink-0 items-center gap-4 sm:gap-6 pr-4 sm:pr-6"
                aria-hidden={loopIndex === 1}
              >
                {ROW_ONE_IMAGES.map((img, idx) => {
                  const key = `r1-${loopIndex}-${idx}`;
                  return (
                    <div
                      key={key}
                      className="group relative h-44 w-68 sm:h-56 sm:w-88 shrink-0 overflow-hidden rounded-2xl border border-metallic-gold/50 bg-champagne-white p-1.5 shadow-[0_8px_22px_-8px_rgba(212,175,55,0.22)] transition-all duration-300 ease-out hover:scale-[1.02] hover:border-gold-bright hover:shadow-[0_12px_32px_-6px_rgba(212,175,55,0.38),0_0_18px_rgba(245,215,110,0.22)]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-4 top-0 z-10 h-px bg-gradient-to-r from-transparent via-gold-bright/80 to-transparent opacity-70 transition-opacity duration-300 ease-out group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-4 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-metallic-gold/70 to-transparent opacity-50 transition-opacity duration-300 ease-out group-hover:opacity-95"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-4 left-0 z-10 w-px bg-gradient-to-b from-transparent via-gold-soft/75 to-transparent opacity-30 transition-opacity duration-300 ease-out group-hover:opacity-85"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-4 right-0 z-10 w-px bg-gradient-to-b from-transparent via-gold-soft/75 to-transparent opacity-30 transition-opacity duration-300 ease-out group-hover:opacity-85"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1 left-1 z-10 h-2.5 w-2.5 rounded-tl-[6px] border-t border-l border-gold-bright/65 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1 right-1 z-10 h-2.5 w-2.5 rounded-tr-[6px] border-t border-r border-gold-bright/65 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1 left-1 z-10 h-2.5 w-2.5 rounded-bl-[6px] border-b border-l border-metallic-gold/60 opacity-50 transition-opacity duration-300 group-hover:opacity-95"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1 right-1 z-10 h-2.5 w-2.5 rounded-br-[6px] border-b border-r border-metallic-gold/60 opacity-50 transition-opacity duration-300 group-hover:opacity-95"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 rounded-2xl ring-1 ring-inset ring-metallic-gold/25 transition-all duration-300 ease-out group-hover:ring-gold-bright/50"
                      />
                      <div className="relative h-full w-full overflow-hidden rounded-xl bg-deep-emerald-green">
                        {!failedImages[img.src] ? (
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="(max-width: 640px) 272px, 352px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                            onError={() => markFailed(img.src)}
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                            <Sparkles className="h-7 w-7 text-royal-gold" />
                            <span className="text-xs font-medium text-light-gold">
                              {img.alt}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="w-full overflow-hidden">
          <motion.div
            className="flex w-max items-center"
            animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 40, ease: 'linear', repeat: Infinity }
            }
          >
            {[0, 1].map((loopIndex) => (
              <div
                key={`row2-${loopIndex}`}
                className="flex shrink-0 items-center gap-4 sm:gap-6 pr-4 sm:pr-6"
                aria-hidden={loopIndex === 1}
              >
                {ROW_TWO_IMAGES.map((img, idx) => {
                  const key = `r2-${loopIndex}-${idx}`;
                  return (
                    <div
                      key={key}
                      className="group relative h-44 w-68 sm:h-56 sm:w-88 shrink-0 overflow-hidden rounded-2xl border border-metallic-gold/50 bg-champagne-white p-1.5 shadow-[0_8px_22px_-8px_rgba(212,175,55,0.22)] transition-all duration-300 ease-out hover:scale-[1.02] hover:border-gold-bright hover:shadow-[0_12px_32px_-6px_rgba(212,175,55,0.38),0_0_18px_rgba(245,215,110,0.22)]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-4 top-0 z-10 h-px bg-gradient-to-r from-transparent via-gold-bright/80 to-transparent opacity-70 transition-opacity duration-300 ease-out group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-4 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-metallic-gold/70 to-transparent opacity-50 transition-opacity duration-300 ease-out group-hover:opacity-95"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-4 left-0 z-10 w-px bg-gradient-to-b from-transparent via-gold-soft/75 to-transparent opacity-30 transition-opacity duration-300 ease-out group-hover:opacity-85"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-4 right-0 z-10 w-px bg-gradient-to-b from-transparent via-gold-soft/75 to-transparent opacity-30 transition-opacity duration-300 ease-out group-hover:opacity-85"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1 left-1 z-10 h-2.5 w-2.5 rounded-tl-[6px] border-t border-l border-gold-bright/65 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1 right-1 z-10 h-2.5 w-2.5 rounded-tr-[6px] border-t border-r border-gold-bright/65 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1 left-1 z-10 h-2.5 w-2.5 rounded-bl-[6px] border-b border-l border-metallic-gold/60 opacity-50 transition-opacity duration-300 group-hover:opacity-95"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1 right-1 z-10 h-2.5 w-2.5 rounded-br-[6px] border-b border-r border-metallic-gold/60 opacity-50 transition-opacity duration-300 group-hover:opacity-95"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 rounded-2xl ring-1 ring-inset ring-metallic-gold/25 transition-all duration-300 ease-out group-hover:ring-gold-bright/50"
                      />
                      <div className="relative h-full w-full overflow-hidden rounded-xl bg-deep-emerald-green">
                        {!failedImages[img.src] ? (
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="(max-width: 640px) 272px, 352px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                            onError={() => markFailed(img.src)}
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                            <Sparkles className="h-7 w-7 text-royal-gold" />
                            <span className="text-xs font-medium text-light-gold">
                              {img.alt}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      </div>
    </section>
  );
}
