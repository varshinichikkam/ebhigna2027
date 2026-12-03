'use client';

import { Suspense, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, ChevronDown, Sparkles, User } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { events } from '@/lib/eventsStore';
import {
  GoldCornerAccents,
  GoldHoverCard,
  GoldSectionDivider,
  GoldSparkleField,
} from '@/components/goldEffects';

function OpenEventContent() {
  const shouldReduceMotion = useReducedMotion();
  const searchParams = useSearchParams();
  const idParam = searchParams.get('id');
  const parsedId = idParam ? Number(idParam) : 1;
  const event = events.find((item) => item.id === parsedId) ?? events[0];

  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [isSubCoordinatorsOpen, setIsSubCoordinatorsOpen] = useState(false);

  const markFailed = (key: string) => {
    setFailedUrls((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <main className="relative flex-1 bg-creamy-white overflow-hidden">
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
                  x: [-35, 35, -35],
                  opacity: [0.18, 0.34, 0.18],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 20, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute top-[14%] -left-1/4 h-24 w-[145%] -rotate-6 bg-gradient-to-r from-transparent via-gold-bright/25 to-transparent blur-2xl"
        />

        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full opacity-75"
        >
          <defs>
            <linearGradient id="openEventGoldTrail" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C6922E" stopOpacity="0" />
              <stop offset="25%" stopColor="#D4AF37" stopOpacity="0.45" />
              <stop offset="52%" stopColor="#F5D76E" stopOpacity="0.82" />
              <stop offset="78%" stopColor="#E8C77A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#C6922E" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -60 150 C 310 60, 680 230, 1060 110 C 1240 55, 1370 75, 1500 120"
            stroke="url(#openEventGoldTrail)"
            strokeWidth="1.25"
            opacity="0.55"
          />
          <path
            d="M -40 520 C 320 430, 700 590, 1120 450 C 1290 395, 1400 405, 1500 435"
            stroke="url(#openEventGoldTrail)"
            strokeWidth="1.1"
            opacity="0.48"
          />
          <motion.path
            d="M -60 150 C 310 60, 680 230, 1060 110 C 1240 55, 1370 75, 1500 120"
            stroke="url(#openEventGoldTrail)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeDasharray="175 760"
            animate={
              shouldReduceMotion
                ? undefined
                : { strokeDashoffset: [0, -935] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 17, repeat: Infinity, ease: 'linear' }
            }
          />
          <motion.path
            d="M -40 520 C 320 430, 700 590, 1120 450 C 1290 395, 1400 405, 1500 435"
            stroke="url(#openEventGoldTrail)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="140 720"
            animate={
              shouldReduceMotion
                ? undefined
                : { strokeDashoffset: [0, 860] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 21, repeat: Infinity, ease: 'linear' }
            }
          />
        </svg>

        <GoldCornerAccents />
        <GoldSparkleField />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Back link */}
        <Link
          href="/#events"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-forest-green hover:text-bronze transition-colors duration-150 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Events</span>
        </Link>

        {/* Top Split: Details on Left & Larger Image on Right */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-12">
          {/* Left Side: Event Details */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-start">
            <h1 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-bold tracking-tight text-deep-emerald-green text-balance">
              {event.event_title}
            </h1>
            <div
              aria-hidden="true"
              className="relative mt-3 h-[1.5px] w-28 overflow-hidden rounded-full bg-gradient-to-r from-metallic-gold via-gold-bright to-transparent shadow-[0_0_10px_rgba(245,215,110,0.45)]"
            >
              {!shouldReduceMotion && (
                <motion.div
                  animate={{ x: ['-100%', '220%'] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: 'easeInOut',
                  }}
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-champagne-white to-transparent opacity-90"
                />
              )}
            </div>
            <p className="mt-2.5 text-lg sm:text-xl font-semibold text-bronze">
              {event.sub_heading}
            </p>

            <div className="mt-5">
              <h2 className="text-base font-bold text-deep-emerald-green">
                Event Details
              </h2>
              <p className="mt-2 whitespace-pre-line text-sm sm:text-base leading-relaxed text-forest-green/90">
                {event.description}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={event.registration_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-gold-deep/40 bg-gradient-to-r from-gold-deep via-metallic-gold to-gold-soft px-7 py-3 text-sm sm:text-base font-semibold text-deep-emerald-green hover:from-metallic-gold hover:via-gold-bright hover:to-gold-soft hover:shadow-[0_0_24px_rgba(212,175,55,0.48)] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
              >
                <span>Register Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Side: Larger Event Image */}
          <div className="lg:col-span-7 order-1 lg:order-2 w-full">
            <div className="group relative overflow-hidden rounded-2xl border border-metallic-gold/65 bg-gradient-to-br from-gold-deep/80 via-gold-bright/90 to-metallic-gold/80 p-[1.5px] shadow-[0_14px_40px_-10px_rgba(212,175,55,0.34)] transition-all duration-300 ease-out hover:border-gold-bright hover:shadow-[0_16px_46px_-8px_rgba(212,175,55,0.48),0_0_22px_rgba(245,215,110,0.26)]">
              {!shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    repeatDelay: 4,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-y-0 z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-gold-bright/25 to-transparent"
                />
              )}
              <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[15px] border-4 border-forest-green bg-creamy-white shadow-xl">
              {!failedUrls[`cover-${event.id}`] && event.cover_image ? (
                <Image
                  src={event.cover_image}
                  alt={event.event_title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain object-center"
                  referrerPolicy="no-referrer"
                  priority
                  onError={() => markFailed(`cover-${event.id}`)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                  <Sparkles className="h-10 w-10 text-royal-gold" />
                  <span className="text-sm font-semibold text-light-gold">
                    {event.event_title}
                  </span>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>

        {/* Guidelines: 2 columns in a single full-width row on desktop, plain bullet points */}
        <section className="mt-10 sm:mt-14 pt-8">
          <div className="mb-8">
            <GoldSectionDivider />
          </div>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold tracking-tight text-deep-emerald-green">
            Guidelines
          </h2>
          <ul className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-2.5 list-disc pl-5 text-sm sm:text-base leading-relaxed text-forest-green/90 marker:text-bronze">
            {event.guidelines.map((guideline, idx) => (
              <li key={idx}>{guideline}</li>
            ))}
          </ul>
        </section>

        {/* Coordinators Row: On desktop 40% Event Coordinator (left) | vertical line | 60% Student Coordinators (30% + 30% right); On mobile stacked & horizontal scroll */}
        <div className="mt-12 sm:mt-14 flex flex-col lg:flex-row lg:items-stretch gap-10 lg:gap-0">
          {/* Event Coordinators (Faculty) - 40% width on desktop */}
          <section className="w-full lg:w-[40%] lg:pr-8 shrink-0">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold tracking-tight text-deep-emerald-green">
              Event Coordinators
            </h2>
            <div className="mt-5 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 sm:grid sm:grid-cols-2 lg:grid-cols-1 sm:gap-6 sm:overflow-visible sm:pb-0">
              {event.event_faculty_coordinator.map((coordinator, idx) => {
                const imgKey = `faculty-${event.id}-${idx}`;
                return (
                  <GoldHoverCard
                    key={`${coordinator.name}-${idx}`}
                    className="min-w-[260px] w-[78%] shrink-0 snap-start sm:w-auto sm:min-w-0 p-6 text-center"
                  >
                    <div className="relative mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full border-2 border-metallic-gold bg-forest-green transition-all duration-300 ease-out group-hover:border-gold-bright group-hover:shadow-[0_0_16px_rgba(245,215,110,0.4)]">
                      {!failedUrls[imgKey] && coordinator.image ? (
                        <Image
                          src={coordinator.image}
                          alt={coordinator.name}
                          fill
                          sizes="128px"
                          className="object-cover object-top"
                          referrerPolicy="no-referrer"
                          onError={() => markFailed(imgKey)}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-royal-gold">
                          <User className="h-9 w-9" />
                        </div>
                      )}
                    </div>
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-deep-emerald-green">
                      {coordinator.name}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base font-medium text-forest-green/90">
                      {coordinator.designation}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-forest-green/85">
                      {coordinator.dept}
                    </p>
                  </GoldHoverCard>
                );
              })}
            </div>
          </section>

          {/* Mobile Horizontal Line (preserved on mobile) & Desktop Vertical Line */}
          <div
            aria-hidden="true"
            className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-metallic-gold/90 to-transparent shadow-[0_0_10px_rgba(245,215,110,0.35)] lg:hidden"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block w-[1.5px] bg-gradient-to-b from-transparent via-metallic-gold/90 to-transparent shadow-[0_0_10px_rgba(245,215,110,0.35)] shrink-0"
          />

          {/* Student Coordinators - remaining ~60% width on desktop (30% + 30% grid) */}
          <section className="w-full lg:flex-1 lg:min-w-0 lg:pl-8">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold tracking-tight text-deep-emerald-green">
              Student Coordinators
            </h2>
            <div className="mt-5 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 sm:grid sm:grid-cols-2 lg:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0">
              {event.event_student_coordinators.map((student, idx) => {
                const imgKey = `student-${event.id}-${idx}`;
                return (
                  <GoldHoverCard
                    key={`${student.roll_no}-${idx}`}
                    className="min-w-[260px] w-[78%] shrink-0 snap-start sm:w-auto sm:min-w-0 p-6 text-center"
                  >
                    <div className="relative mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full border-2 border-metallic-gold bg-forest-green transition-all duration-300 ease-out group-hover:border-gold-bright group-hover:shadow-[0_0_16px_rgba(245,215,110,0.4)]">
                      {!failedUrls[imgKey] && student.image ? (
                        <Image
                          src={student.image}
                          alt={student.name}
                          fill
                          sizes="112px"
                          className="object-cover object-top"
                          referrerPolicy="no-referrer"
                          onError={() => markFailed(imgKey)}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-royal-gold">
                          <User className="h-8 w-8" />
                        </div>
                      )}
                    </div>
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-deep-emerald-green">
                      {student.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-bronze tabular-nums">
                      {student.roll_no}
                    </p>
                  </GoldHoverCard>
                );
              })}
            </div>
          </section>
        </div>

        {/* Subcoordinators Section */}
        <section className="mt-12 sm:mt-14 pt-8">
          <div className="mb-8">
            <GoldSectionDivider />
          </div>
          {/* Mobile Tap Toggle */}
          <button
            type="button"
            onClick={() => setIsSubCoordinatorsOpen((prev) => !prev)}
            aria-expanded={isSubCoordinatorsOpen}
            className="flex w-full lg:hidden min-h-[48px] items-center justify-between rounded-xl border border-metallic-gold/50 bg-champagne-white px-5 py-3 text-left shadow-sm transition-all duration-300 ease-out hover:border-gold-bright hover:shadow-[0_8px_22px_-6px_rgba(212,175,55,0.32),0_0_14px_rgba(245,215,110,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
          >
            <span className="font-[family-name:var(--font-cormorant)] text-2xl font-bold tracking-tight text-deep-emerald-green">
              Sub Student Coordinators
            </span>
            <ChevronDown
              className={`h-5 w-5 text-bronze transition-transform duration-200 ${
                isSubCoordinatorsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Desktop Heading */}
          <h2 className="hidden lg:block font-[family-name:var(--font-cormorant)] text-3xl font-bold tracking-tight text-deep-emerald-green">
            Sub Student Coordinators
          </h2>

          <div
            className={`${
              isSubCoordinatorsOpen ? 'grid' : 'hidden'
            } lg:grid mt-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6`}
          >
            {event.event_sub_coordinators.map((sub) => (
              <GoldHoverCard
                key={sub.roll_no}
                className="p-6 text-center"
              >
                <p className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-bold text-deep-emerald-green">
                  {sub.name}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-bronze tabular-nums">
                  {sub.roll_no}
                </p>
              </GoldHoverCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default function OpenEventPage() {
  return (
    <div className="flex min-h-screen flex-col bg-creamy-white text-deep-emerald-green">
      <Header />
      <Suspense
        fallback={
          <main className="flex-1 bg-creamy-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
              <p className="text-sm font-medium text-forest-green">
                Loading event details...
              </p>
            </div>
          </main>
        }
      >
        <OpenEventContent />
      </Suspense>
      <Footer />
    </div>
  );
}
