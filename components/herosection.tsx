'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GoldCornerAccents, GoldSparkleField } from '@/components/goldEffects';

const ROTATING_EXPERIENCES = ['Technology', 'Fun', 'Experiments', 'Innovations'];

const HERO_SLIDES = [
  {
    src: '/ebhignaposter.jpeg',
    alt: 'Ebhigna 2k27 Events and Coordinators Banner',
  },
  {
    src: '/stridesposter.jpeg',
    alt: 'Strides 2K27 Ebhigna Department of CSE AI Event Banner',
  },
];

const WORD_INTERVAL_MS = 2400;
const SLIDE_INTERVAL_MS = 2500;

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_EXPERIENCES.length);
    }, WORD_INTERVAL_MS);

    return () => clearInterval(wordTimer);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const slideTimer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(slideTimer);
  }, [isPaused]);

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-creamy-white"
    >
      {/* Ambient Floating Smoke Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [-25, 35, -15, -25],
                  y: [20, -25, 10, 20],
                  scale: [1, 1.12, 0.96, 1],
                  opacity: [0.35, 0.55, 0.4, 0.35],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 18, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute -top-20 -left-24 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-forest-green/20 blur-3xl"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [30, -30, 15, 30],
                  y: [15, -35, -10, 15],
                  scale: [1.05, 0.94, 1.1, 1.05],
                  opacity: [0.4, 0.65, 0.45, 0.4],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 22, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute top-1/4 left-1/3 h-72 w-96 sm:h-[26rem] sm:w-[34rem] rounded-full bg-deep-emerald-green/15 blur-3xl"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [-20, 25, -30, -20],
                  y: [-15, 25, -5, -15],
                  scale: [0.95, 1.08, 1, 0.95],
                  opacity: [0.3, 0.5, 0.35, 0.3],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 20, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute -bottom-24 left-1/4 h-80 w-[26rem] sm:h-[28rem] sm:w-[36rem] rounded-full bg-forest-green/15 blur-3xl"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [20, -25, 30, 20],
                  y: [25, -20, 15, 25],
                  scale: [1, 1.1, 0.95, 1],
                  opacity: [0.35, 0.55, 0.4, 0.35],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 16, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute -bottom-16 -right-20 h-72 w-80 sm:h-[26rem] sm:w-[30rem] rounded-full bg-deep-emerald-green/20 blur-3xl"
        />

        {/* Subtle Gold Light Streaks Behind Hero Content */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [-30, 40, -30],
                  opacity: [0.22, 0.42, 0.22],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 18, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute top-[18%] -left-1/4 h-28 w-[140%] -rotate-12 bg-gradient-to-r from-transparent via-gold-bright/20 to-transparent blur-2xl"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [30, -35, 30],
                  opacity: [0.18, 0.35, 0.18],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 22, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute bottom-[15%] -left-1/4 h-24 w-[140%] rotate-6 bg-gradient-to-r from-transparent via-metallic-gold/15 to-transparent blur-3xl"
        />

        {/* Flowing Curved Metallic-Gold Energy Trails */}
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full opacity-80"
        >
          <defs>
            <linearGradient id="heroGoldTrailA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C6922E" stopOpacity="0" />
              <stop offset="25%" stopColor="#D4AF37" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#F5D76E" stopOpacity="0.7" />
              <stop offset="80%" stopColor="#E8C77A" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#C6922E" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroGoldTrailB" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E8C77A" stopOpacity="0" />
              <stop offset="30%" stopColor="#D4AF37" stopOpacity="0.35" />
              <stop offset="65%" stopColor="#F5D76E" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#C6922E" stopOpacity="0" />
            </linearGradient>
            <filter id="heroGoldGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base Thin Metallic-Gold Curves */}
          <path
            d="M -60 560 C 260 410, 490 610, 840 370 C 1090 198, 1270 155, 1500 245"
            stroke="url(#heroGoldTrailA)"
            strokeWidth="1.25"
            opacity="0.55"
          />
          <path
            d="M -80 230 C 280 120, 560 330, 930 195 C 1170 108, 1330 48, 1510 115"
            stroke="url(#heroGoldTrailB)"
            strokeWidth="1"
            opacity="0.45"
          />
          <path
            d="M -40 650 C 340 530, 710 680, 1080 490 C 1270 392, 1380 395, 1500 435"
            stroke="url(#heroGoldTrailA)"
            strokeWidth="1.1"
            opacity="0.4"
          />

          {/* Slowly Moving Glowing Light Trail Pulses */}
          <motion.path
            d="M -60 560 C 260 410, 490 610, 840 370 C 1090 198, 1270 155, 1500 245"
            stroke="url(#heroGoldTrailA)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="190 720"
            filter="url(#heroGoldGlow)"
            animate={
              shouldReduceMotion
                ? undefined
                : { strokeDashoffset: [910, 0] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 16, repeat: Infinity, ease: 'linear' }
            }
          />
          <motion.path
            d="M -80 230 C 280 120, 560 330, 930 195 C 1170 108, 1330 48, 1510 115"
            stroke="url(#heroGoldTrailB)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="150 680"
            filter="url(#heroGoldGlow)"
            animate={
              shouldReduceMotion
                ? undefined
                : { strokeDashoffset: [0, 830] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 20, repeat: Infinity, ease: 'linear' }
            }
          />
        </svg>

        <GoldCornerAccents />
        <GoldSparkleField />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-x-12 lg:gap-y-6">
          {/* Intro Text (Top on mobile without description; Top-Left on desktop with description) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end flex flex-col items-start text-left">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-bronze">
              Strides Since 2007
            </p>

            <h1 className="mt-2.5 text-3xl sm:text-4xl xl:text-[2.75rem] font-bold leading-tight tracking-tight text-deep-emerald-green text-balance">
              Ebhigna 2K27 -{' '}
              <span className="text-forest-green">
                The Department of Artificial Intelligence
              </span>
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-2 text-lg sm:text-2xl font-semibold text-deep-emerald-green">
              <span>Experience the</span>
              <span className="relative inline-flex min-w-[140px] sm:min-w-[170px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_EXPERIENCES[wordIndex]}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="inline-block font-bold text-bronze underline decoration-royal-gold decoration-2 underline-offset-4"
                  >
                    {ROTATING_EXPERIENCES[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>

            {/* Description shown on desktop only */}
            <p className="hidden lg:block mt-4 max-w-xl text-base leading-relaxed text-forest-green/90">
              Join Pragati University&apos;s flagship online technical symposium hosted by
              the Department of CSE (Artificial Intelligence). Compete across coding,
              prompt engineering, debugging, and AI showcases with peers nationwide.
            </p>
          </div>

          {/* Animated Showcase (Above CTA buttons on mobile; Right Side spanning rows on desktop) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 lg:self-center w-full">
            {/* Premium Gold Decorative Outer Frame */}
            <div className="relative rounded-2xl bg-gradient-to-br from-gold-deep via-gold-bright to-metallic-gold p-[2px] shadow-[0_14px_42px_-10px_rgba(212,175,55,0.38)]">
              {/* Subtle Corner Metallic Gold Accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -left-2 h-5 w-5 border-t-2 border-l-2 border-metallic-gold rounded-tl-md"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-metallic-gold rounded-br-md"
              />

              <div
                className="relative w-full overflow-hidden rounded-[14px] border-4 border-deep-emerald-green bg-deep-emerald-green shadow-xl"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocus={() => setIsPaused(true)}
                onBlur={() => setIsPaused(false)}
                aria-roledescription="carousel"
                aria-label="Ebhigna 2027 Event Highlights"
              >
                <div className="relative w-full aspect-video overflow-hidden rounded-[10px] border border-gold-bright/85">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={HERO_SLIDES[slideIndex].src}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 1.02, x: 14 }
                      }
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 0.99, x: -14 }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                      }
                      className="relative h-full w-full"
                    >
                      <Image
                        src={HERO_SLIDES[slideIndex].src}
                        alt={HERO_SLIDES[slideIndex].alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Gentle Gold Shimmer Sweep */}
                  {!shouldReduceMotion && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ x: ['-120%', '220%'] }}
                      transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        repeatDelay: 4.5,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-gold-bright/15 to-transparent"
                    />
                  )}
                </div>

                {/* Navigation Arrows */}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous image"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-metallic-gold/70 bg-deep-emerald-green/80 backdrop-blur-sm text-light-gold hover:bg-forest-green hover:text-gold-bright hover:border-gold-bright hover:shadow-[0_0_16px_rgba(245,215,110,0.45)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next image"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-metallic-gold/70 bg-deep-emerald-green/80 backdrop-blur-sm text-light-gold hover:bg-forest-green hover:text-gold-bright hover:border-gold-bright hover:shadow-[0_0_16px_rgba(245,215,110,0.45)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Slide Indicators */}
            <div
              className="mt-4 flex items-center justify-center lg:justify-end gap-2"
              role="tablist"
              aria-label="Select featured image"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show image ${idx + 1}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold ${
                      isActive
                        ? 'w-8 bg-deep-emerald-green'
                        : 'w-2.5 bg-bronze/40 hover:bg-bronze/75'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* CTA Buttons & Date Line (Below Images on mobile; Bottom-Left on desktop) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start flex flex-col items-start">
            <div className="flex w-full sm:w-auto flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#events"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-gold-deep/40 bg-gradient-to-r from-gold-deep via-metallic-gold to-gold-soft px-7 py-3 text-sm sm:text-base font-semibold text-deep-emerald-green hover:from-metallic-gold hover:via-gold-bright hover:to-gold-soft hover:shadow-[0_0_24px_rgba(212,175,55,0.48)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
              >
                View Events
              </a>
              <a
                href="#contact-us"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-metallic-gold/75 bg-champagne-white px-7 py-3 text-sm sm:text-base font-semibold text-deep-emerald-green hover:border-metallic-gold hover:bg-warm-ivory hover:shadow-[0_0_20px_rgba(212,175,55,0.32)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-metallic-gold"
              >
                Contact Us
              </a>
            </div>

            {/* Event Date with Blinking Arrow Transition */}
            <div className="mt-6 inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-deep-emerald-green">
              <span>Get ready 8-9th of January 2027</span>
              <motion.span
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: [1, 0.2, 1], x: [0, 4, 0] }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
                }
                className="inline-flex items-center text-bronze"
              >
                <ArrowRight className="h-5 w-5" />
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
