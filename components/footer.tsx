import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { GoldCornerAccents, GoldSectionDivider } from '@/components/goldEffects';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Events', href: '#events' },
  { label: 'Coordinators', href: '#coordinators' },
  { label: 'Details', href: '#details' },
  { label: 'Contact Us', href: '#contact-us' },
  { label: 'FAQ', href: '#faq' },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-deep-emerald-green text-champagne-white">
      <GoldSectionDivider />
      <GoldCornerAccents variant="dark" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Brand Lockup */}
          <div className="flex items-center gap-3">
            <span className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-metallic-gold bg-forest-green shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.3)]">
              <Image
                src="/ebhigna2027_logo.png"
                alt="Ebhigna 2027 Logo"
                fill
                sizes="44px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </span>
            <div>
              <p className="text-lg font-bold tracking-wide text-royal-gold">
                Ebhigna 2027
              </p>
              <p className="text-xs sm:text-sm text-light-gold/80">
                Department of CSE (Artificial Intelligence) · Pragati University
              </p>
              <p className="mt-2 inline-flex flex-wrap items-center gap-1.5 rounded-md border border-metallic-gold/60 bg-forest-green/80 px-3 py-1 text-xs sm:text-sm text-champagne-white shadow-[0_0_16px_rgba(245,215,110,0.24)]">
                <Sparkles className="h-3.5 w-3.5 text-gold-bright shrink-0" aria-hidden="true" />
                <span>Website created by</span>
                <span className="font-semibold text-gold-bright">
                  Ch. S. Varshini  (24A31A43D8) , Ch . Praveen (24A31A43G8)
                </span>
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-7 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-champagne-white/90 hover:text-royal-gold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-8">
          <div
            aria-hidden="true"
            className="h-px w-full bg-gradient-to-r from-transparent via-metallic-gold/55 to-transparent"
          />
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-gold-soft/85">
          <p>&copy; 2027 Ebhigna 2027. All rights reserved.</p>
          <p className="text-light-gold/75">8th &amp; 9th January 2027 · Online Mode</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
