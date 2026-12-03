'use client';

import { FormEvent, useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import {
  GoldCornerAccents,
  GoldHoverCard,
  GoldSectionDivider,
} from '@/components/goldEffects';

const WHATSAPP_TARGET = '917288848831';

export default function ContactUs() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [dept, setDept] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMobile = mobile.trim();
    const trimmedDept = dept.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedName || !trimmedMobile || !trimmedDept) {
      setError('Please fill in your name, mobile number, and department.');
      setSubmitted(false);
      return;
    }

    setError('');
    setSubmitted(true);

    const formattedMessage = [
      'Hello Ebhigna 2027 Team,',
      '',
      `Name: ${trimmedName}`,
      `Mobile: ${trimmedMobile}`,
      `Department: ${trimmedDept}`,
      `Notes: ${trimmedNotes || 'N/A'}`,
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_TARGET}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  return (
    <section
      id="contact-us"
      className="relative w-full overflow-hidden bg-creamy-white"
    >
      <GoldSectionDivider />
      <GoldCornerAccents />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          {/* Left Side: Direct Call, Mobile Numbers, Instagram & Email */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <h2 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-bold tracking-tight text-deep-emerald-green">
              Contact Us
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-green/90">
              Reach out to our organizing team for event queries, registrations,
              or participation assistance.
            </p>

            {/* Primary Call Button */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="tel:7288848831"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-gold-deep/40 bg-gradient-to-r from-gold-deep via-metallic-gold to-gold-soft px-6 py-3 text-sm sm:text-base font-semibold text-deep-emerald-green hover:from-metallic-gold hover:via-gold-bright hover:to-gold-soft hover:shadow-[0_0_22px_rgba(212,175,55,0.48)] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Direct Contact Channels */}
            <div className="mt-6 w-full space-y-3">
              <GoldHoverCard className="flex min-h-[56px] items-center gap-3.5 rounded-xl px-4 py-3 hover:bg-warm-ivory/60">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-metallic-gold/55 bg-deep-emerald-green text-gold-bright transition-colors duration-300 group-hover:border-gold-bright shrink-0">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-bronze">Primary Mobiles</p>
                  <div className="flex flex-wrap items-center gap-x-2 text-sm sm:text-base font-semibold text-deep-emerald-green tabular-nums">
                    <a
                      href="tel:7288848831"
                      className="hover:text-bronze transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
                    >
                      7288848831
                    </a>
                    <span className="text-bronze/60">,</span>
                    <a
                      href="tel:6281757647"
                      className="hover:text-bronze transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
                    >
                      6281757647
                    </a>
                  </div>
                </div>
              </GoldHoverCard>

              <a
                href="https://www.instagram.com/ebhigna_2k27?utm_source=qr&bqrl=MXh2Yzhmbno2YWdoMA=="
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden flex min-h-[56px] items-center gap-3.5 rounded-xl border border-metallic-gold/50 bg-champagne-white px-4 py-3 shadow-[0_6px_20px_-8px_rgba(212,175,55,0.2)] transition-all duration-300 ease-out hover:border-gold-bright hover:bg-warm-ivory/60 hover:shadow-[0_12px_32px_-6px_rgba(212,175,55,0.36),0_0_18px_rgba(245,215,110,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
              >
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
                  className="pointer-events-none absolute top-1.5 left-1.5 h-2 w-2 rounded-tl-[3px] border-t border-l border-gold-bright opacity-40 transition-opacity duration-300 group-hover:opacity-95"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 right-1.5 h-2 w-2 rounded-tr-[3px] border-t border-r border-gold-bright opacity-40 transition-opacity duration-300 group-hover:opacity-95"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-1.5 h-2 w-2 rounded-bl-[3px] border-b border-l border-metallic-gold opacity-30 transition-opacity duration-300 group-hover:opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 right-1.5 h-2 w-2 rounded-br-[3px] border-b border-r border-metallic-gold opacity-30 transition-opacity duration-300 group-hover:opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-metallic-gold/15 transition-all duration-300 group-hover:ring-gold-bright/50"
                />
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-metallic-gold/55 bg-deep-emerald-green text-gold-bright transition-colors duration-300 group-hover:border-gold-bright shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2} 
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <rect x={2} y={2} width={20} height={20} rx={5} />
                    <circle cx={12} cy={12} r={4} />
                    <circle cx={18} cy={6} r={1} fill="currentColor" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-bronze">Instagram</p>
                  <p className="text-sm sm:text-base font-semibold text-deep-emerald-green truncate">
                    EBHIGNA_2K27
                  </p>
                </div>
              </a>

              <a
                href="mailto:ebhigna2k27@gmail.com"
                className="group relative overflow-hidden flex min-h-[56px] items-center gap-3.5 rounded-xl border border-metallic-gold/50 bg-champagne-white px-4 py-3 shadow-[0_6px_20px_-8px_rgba(212,175,55,0.2)] transition-all duration-300 ease-out hover:border-gold-bright hover:bg-warm-ivory/60 hover:shadow-[0_12px_32px_-6px_rgba(212,175,55,0.36),0_0_18px_rgba(245,215,110,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
              >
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
                  className="pointer-events-none absolute top-1.5 left-1.5 h-2 w-2 rounded-tl-[3px] border-t border-l border-gold-bright opacity-40 transition-opacity duration-300 group-hover:opacity-95"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 right-1.5 h-2 w-2 rounded-tr-[3px] border-t border-r border-gold-bright opacity-40 transition-opacity duration-300 group-hover:opacity-95"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-1.5 h-2 w-2 rounded-bl-[3px] border-b border-l border-metallic-gold opacity-30 transition-opacity duration-300 group-hover:opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 right-1.5 h-2 w-2 rounded-br-[3px] border-b border-r border-metallic-gold opacity-30 transition-opacity duration-300 group-hover:opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-metallic-gold/15 transition-all duration-300 group-hover:ring-gold-bright/50"
                />
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-metallic-gold/55 bg-deep-emerald-green text-gold-bright transition-colors duration-300 group-hover:border-gold-bright shrink-0">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-bronze">Email</p>
                  <p className="text-sm sm:text-base font-semibold text-deep-emerald-green break-all">
                    ebhigna2k27@gmail.com
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Side: Enquiry Form */}
          <div className="lg:col-span-7 w-full">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="group relative overflow-hidden rounded-2xl border border-metallic-gold/55 bg-champagne-white p-6 sm:p-8 shadow-[0_10px_30px_-10px_rgba(212,175,55,0.22)] transition-all duration-300 ease-out hover:border-gold-bright hover:shadow-[0_14px_34px_-8px_rgba(212,175,55,0.36),0_0_18px_rgba(245,215,110,0.2)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold-bright to-transparent opacity-55 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-metallic-gold to-transparent opacity-30 transition-opacity duration-300 group-hover:opacity-90"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-6 left-0 w-px bg-gradient-to-b from-transparent via-gold-soft/75 to-transparent opacity-25 transition-opacity duration-300 group-hover:opacity-85"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-6 right-0 w-px bg-gradient-to-b from-transparent via-gold-soft/75 to-transparent opacity-25 transition-opacity duration-300 group-hover:opacity-85"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 rounded-tl-[4px] border-t border-l border-gold-bright opacity-50 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 rounded-tr-[4px] border-t border-r border-gold-bright opacity-50 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 rounded-bl-[4px] border-b border-l border-metallic-gold opacity-40 transition-opacity duration-300 group-hover:opacity-95"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 rounded-br-[4px] border-b border-r border-metallic-gold opacity-40 transition-opacity duration-300 group-hover:opacity-95"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-metallic-gold/15 transition-all duration-300 group-hover:ring-gold-bright/45"
              />
              <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-deep-emerald-green">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-forest-green/85">
                Fill in your details and send a formatted message directly to our
                coordinator.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-deep-emerald-green"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full min-h-[44px] rounded-lg border border-champagne-gold bg-creamy-white px-3.5 py-2.5 text-sm text-deep-emerald-green placeholder:text-sage-green/70 focus:border-deep-emerald-green focus:outline-none focus:ring-2 focus:ring-royal-gold/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-mobile"
                    className="block text-sm font-semibold text-deep-emerald-green"
                  >
                    Mobile
                  </label>
                  <input
                    id="contact-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="Enter your mobile number"
                    className="mt-1.5 w-full min-h-[44px] rounded-lg border border-champagne-gold bg-creamy-white px-3.5 py-2.5 text-sm text-deep-emerald-green placeholder:text-sage-green/70 tabular-nums focus:border-deep-emerald-green focus:outline-none focus:ring-2 focus:ring-royal-gold/50"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-dept"
                    className="block text-sm font-semibold text-deep-emerald-green"
                  >
                    Dept
                  </label>
                  <input
                    id="contact-dept"
                    type="text"
                    required
                    value={dept}
                    onChange={(e) => setDept(e.target.value)}
                    placeholder="e.g. CSE (AI), CSE, IT"
                    className="mt-1.5 w-full min-h-[44px] rounded-lg border border-champagne-gold bg-creamy-white px-3.5 py-2.5 text-sm text-deep-emerald-green placeholder:text-sage-green/70 focus:border-deep-emerald-green focus:outline-none focus:ring-2 focus:ring-royal-gold/50"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-notes"
                    className="block text-sm font-semibold text-deep-emerald-green"
                  >
                    Notes
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Write your question or event enquiry..."
                    className="mt-1.5 w-full rounded-lg border border-champagne-gold bg-creamy-white px-3.5 py-2.5 text-sm text-deep-emerald-green placeholder:text-sage-green/70 focus:border-deep-emerald-green focus:outline-none focus:ring-2 focus:ring-royal-gold/50"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 text-sm font-medium text-bronze"
                >
                  {error}
                </p>
              )}

              {submitted && !error && (
                <p className="mt-4 text-sm font-medium text-forest-green">
                  Redirecting with your formatted enquiry to 7288848831...
                </p>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-gold-deep/40 bg-gradient-to-r from-gold-deep via-metallic-gold to-gold-soft px-7 py-3 text-sm sm:text-base font-semibold text-deep-emerald-green hover:from-metallic-gold hover:via-gold-bright hover:to-gold-soft hover:shadow-[0_0_22px_rgba(212,175,55,0.48)] transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald-green"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Enquiry</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
