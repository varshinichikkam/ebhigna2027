'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { faqs } from '@/lib/faqsStore';
import { GoldCornerAccents, GoldHoverCard, GoldSectionDivider } from '@/components/goldEffects';

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden bg-warm-ivory"
    >
      <GoldSectionDivider />
      <GoldCornerAccents />
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Heading */}
        <div className="text-center">
          <h2 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-bold tracking-tight text-deep-emerald-green">
            Have Questions? Check our FAQ&apos;s
          </h2>
        </div>

        {/* Expandable FAQ List */}
        <div className="mt-10 space-y-3.5">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <GoldHoverCard
                key={faq.id}
                className={
                  isOpen
                    ? 'border-gold-bright shadow-[0_12px_32px_-6px_rgba(212,175,55,0.34),0_0_18px_rgba(245,215,110,0.22)]'
                    : ''
                }
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="relative z-10 flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer hover:bg-creamy-white/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-deep-emerald-green"
                >
                  <span className="text-base sm:text-lg font-semibold text-deep-emerald-green">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-metallic-gold/45 bg-warm-ivory text-bronze transition-colors duration-300 group-hover:border-gold-bright"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                      }
                      className="overflow-hidden"
                    >
                      <div className="relative z-10 border-t border-metallic-gold/30 px-5 py-4 sm:px-6 sm:py-5 text-sm sm:text-base leading-relaxed text-forest-green/90">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GoldHoverCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
