'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Phone, User } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  facultyCoordinators,
  hodCoordinator,
  mediaCoordinators,
  studentCoordinators,
  techCoordinators,
} from '@/lib/coordinatorsStore';
import {
  GoldCornerAccents,
  GoldHoverCard,
  GoldSectionDivider,
  GoldSparkleField,
} from '@/components/goldEffects';

export default function CoordinatorsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [isTechMediaOpen, setIsTechMediaOpen] = useState(false);

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="coordinators"
      className="relative w-full overflow-hidden bg-creamy-white"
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
                  x: [-25, 35, -25],
                  opacity: [0.16, 0.3, 0.16],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 20, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute top-[16%] -left-1/4 h-24 w-[140%] -rotate-6 bg-gradient-to-r from-transparent via-gold-bright/20 to-transparent blur-2xl"
        />

        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full opacity-65"
        >
          <defs>
            <linearGradient id="coordGoldTrail" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C6922E" stopOpacity="0" />
              <stop offset="30%" stopColor="#D4AF37" stopOpacity="0.4" />
              <stop offset="55%" stopColor="#F5D76E" stopOpacity="0.65" />
              <stop offset="80%" stopColor="#E8C77A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#C6922E" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -60 220 C 310 120, 620 340, 1020 180 C 1220 100, 1360 120, 1500 175"
            stroke="url(#coordGoldTrail)"
            strokeWidth="1.15"
            opacity="0.5"
          />
          <path
            d="M -40 710 C 340 600, 740 760, 1140 580 C 1300 508, 1400 510, 1500 540"
            stroke="url(#coordGoldTrail)"
            strokeWidth="1"
            opacity="0.42"
          />
          <motion.path
            d="M -60 220 C 310 120, 620 340, 1020 180 C 1220 100, 1360 120, 1500 175"
            stroke="url(#coordGoldTrail)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="170 720"
            animate={
              shouldReduceMotion
                ? undefined
                : { strokeDashoffset: [890, 0] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 18, repeat: Infinity, ease: 'linear' }
            }
          />
        </svg>

        <GoldCornerAccents />
        <GoldSparkleField />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-bold tracking-tight text-deep-emerald-green">
            Coordinators
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-px w-28 bg-gradient-to-r from-transparent via-metallic-gold to-transparent"
          />
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-green/90">
            Meet the department leadership, faculty mentors, and student leads
            guiding Ebhigna 2027.
          </p>
        </div>

        {/* Center Tier 1: HoD of CSE-AI */}
        <div className="mt-10 sm:mt-12 text-center">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-bronze">
            HoD of CSE-AI
          </h3>
          <div className="group mx-auto mt-4 max-w-md rounded-2xl border border-metallic-gold/55 bg-gradient-to-br from-gold-deep/55 via-gold-bright/75 to-metallic-gold/55 p-[1.5px] shadow-[0_10px_28px_-8px_rgba(212,175,55,0.22)] transition-all duration-300 ease-out hover:border-gold-bright hover:shadow-[0_14px_34px_-6px_rgba(212,175,55,0.38),0_0_18px_rgba(245,215,110,0.22)]">
            <div className="relative overflow-hidden rounded-[14.5px] bg-champagne-white p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 rounded-tl-[4px] border-t border-l border-gold-bright/65 transition-opacity duration-300 group-hover:border-gold-bright"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 rounded-tr-[4px] border-t border-r border-gold-bright/65 transition-opacity duration-300 group-hover:border-gold-bright"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 rounded-bl-[4px] border-b border-l border-metallic-gold/55 transition-opacity duration-300 group-hover:border-gold-bright"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 rounded-br-[4px] border-b border-r border-metallic-gold/55 transition-opacity duration-300 group-hover:border-gold-bright"
              />
              {!shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{
                    duration: 4.8,
                    repeat: Infinity,
                    repeatDelay: 5.2,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-gold-bright/14 to-transparent"
                />
              )}
            <div className="relative mx-auto mb-4 h-36 w-36 overflow-hidden rounded-full border-2 border-metallic-gold bg-forest-green transition-all duration-300 ease-out group-hover:border-gold-bright group-hover:shadow-[0_0_16px_rgba(245,215,110,0.4)]">
              {!failedImages['hod'] && hodCoordinator.image ? (
                <Image
                  src={hodCoordinator.image}
                  alt={hodCoordinator.name}
                  fill
                  sizes="144px"
                  className="object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={() => markFailed('hod')}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-royal-gold">
                  <User className="h-10 w-10" />
                </div>
              )}
            </div>
            <p className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-deep-emerald-green">
              {hodCoordinator.name}
            </p>
            <p className="mt-1.5 text-sm sm:text-base font-medium text-forest-green/90">
              {hodCoordinator.designation}
            </p>
            </div>
          </div>
        </div>

        {/* Center Tier 2 (2 Columns): Faculty Coordinators */}
        <div className="mt-10 sm:mt-12 text-center">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-bronze">
            Faculty Coordinators
          </h3>
          <div className="mx-auto mt-4 max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {facultyCoordinators.map((faculty, idx) => {
              const key = `faculty-${idx}`;
              return (
                <GoldHoverCard
                  key={faculty.name}
                  className="p-6 text-center"
                >
                  <div className="relative mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full border-2 border-metallic-gold bg-forest-green transition-all duration-300 ease-out group-hover:border-gold-bright group-hover:shadow-[0_0_16px_rgba(245,215,110,0.4)]">
                    {!failedImages[key] && faculty.image ? (
                      <Image
                        src={faculty.image}
                        alt={faculty.name}
                        fill
                        sizes="128px"
                        className="object-cover object-top"
                        referrerPolicy="no-referrer"
                        onError={() => markFailed(key)}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-royal-gold">
                        <User className="h-9 w-9" />
                      </div>
                    )}
                  </div>
                  <p className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-deep-emerald-green">
                    {faculty.name}
                  </p>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-forest-green/90">
                    {faculty.designation}
                  </p>
                </GoldHoverCard>
              );
            })}
          </div>
        </div>

        {/* Center Tier 3 (2 Columns): Student Coordinators */}
        <div className="mt-10 sm:mt-12 text-center">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-bronze">
            Student Coordinators
          </h3>
          <div className="mx-auto mt-4 max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {studentCoordinators.map((student, idx) => {
              const key = `student-${idx}`;
              return (
                <GoldHoverCard
                  key={student.roll_no}
                  className="p-6 text-center"
                >
                  <div className="relative mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full border-2 border-metallic-gold bg-forest-green transition-all duration-300 ease-out group-hover:border-gold-bright group-hover:shadow-[0_0_16px_rgba(245,215,110,0.4)]">
                    {!failedImages[key] && student.image ? (
                      <Image
                        src={student.image}
                        alt={student.name}
                        fill
                        sizes="112px"
                        className="object-cover object-top"
                        referrerPolicy="no-referrer"
                        onError={() => markFailed(key)}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-royal-gold">
                        <User className="h-8 w-8" />
                      </div>
                    )}
                  </div>
                  <p className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-deep-emerald-green">
                    {student.name}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-bronze tabular-nums">
                    {student.roll_no}
                  </p>
                  <a
                    href={`tel:${student.mobile}`}
                    className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-metallic-gold/55 bg-creamy-white px-4 py-1.5 text-sm font-semibold text-deep-emerald-green hover:bg-warm-ivory hover:border-metallic-gold hover:shadow-[0_0_16px_rgba(212,175,55,0.32)] transition-all duration-200 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
                  >
                    <Phone className="h-3.5 w-3.5 text-bronze" />
                    <span>{student.mobile}</span>
                  </a>
                </GoldHoverCard>
              );
            })}
          </div>
        </div>

        {/* Tier 4: Tech & Media Coordinators */}
        <div className="mt-10 sm:mt-12">
          {/* Mobile Tap Toggle */}
          <button
            type="button"
            onClick={() => setIsTechMediaOpen((prev) => !prev)}
            aria-expanded={isTechMediaOpen}
            className="mx-auto flex w-full max-w-md lg:hidden min-h-[48px] items-center justify-between rounded-xl border border-metallic-gold/50 bg-champagne-white px-5 py-3 text-left shadow-sm transition-all duration-200 hover:border-metallic-gold hover:shadow-[0_0_16px_rgba(212,175,55,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-bronze">
              Tech &amp; Media Coordinators
            </span>
            <ChevronDown
              className={`h-5 w-5 text-bronze transition-transform duration-200 ${
                isTechMediaOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Desktop Heading */}
          <h3 className="hidden lg:block text-center text-sm font-semibold uppercase tracking-widest text-bronze">
            Tech &amp; Media Coordinators
          </h3>

          <div
            className={`${isTechMediaOpen ? 'block' : 'hidden'} lg:block mt-6`}
          >
            <div className="flex flex-col lg:flex-row lg:items-stretch gap-8 lg:gap-0">
              {/* Left: Tech Coordinators (1 column, 3 rows) */}
              <div className="w-full lg:w-[26%] lg:pr-8 shrink-0">
                <h4 className="text-center text-xs font-semibold uppercase tracking-widest text-bronze">
                  Tech Coordinators
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-5 sm:gap-6">
                  {techCoordinators.map((coord) => (
                    <GoldHoverCard
                      key={coord.roll_no}
                      className="p-6 text-center"
                    >
                      <p className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-bold text-deep-emerald-green">
                        {coord.name}
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-bronze tabular-nums">
                        {coord.roll_no}
                      </p>
                    </GoldHoverCard>
                  ))}
                </div>
              </div>

              {/* Mobile Horizontal Line & Desktop Vertical Line */}
              <hr className="border-t border-metallic-gold/45 lg:hidden" />
              <div
                aria-hidden="true"
                className="hidden lg:block w-px bg-gradient-to-b from-transparent via-metallic-gold/65 to-transparent shrink-0"
              />

              {/* Right: Media Coordinator (3 columns, 2 rows) */}
              <div className="w-full lg:flex-1 lg:min-w-0 lg:pl-8">
                <h4 className="text-center text-xs font-semibold uppercase tracking-widest text-bronze">
                  Media Coordinators
                </h4>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {mediaCoordinators.map((coord) => (
                    <GoldHoverCard
                      key={coord.roll_no}
                      className="p-6 text-center flex flex-col justify-center"
                    >
                      <p className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-bold text-deep-emerald-green">
                        {coord.name}
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-bronze tabular-nums">
                        {coord.roll_no}
                      </p>
                    </GoldHoverCard>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
