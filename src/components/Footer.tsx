import { MessageCircle, Package, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { LyfexLogo } from './LyfexLogo';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  storeWhatsApp: string;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ storeWhatsApp, onNavigate }: FooterProps) {
  const quickInquiryUrl = buildWhatsAppUrl(
    storeWhatsApp,
    'Hello store.lyfexdigital.com, I have a question about availability from your 2026–2027 catalogue.'
  );

  return (
    <>
      <section id="ordering" className="border-b border-[#E4E4E7] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#DC2626]">
              Simple Direct Checkout
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#111827]">
              How WhatsApp Ordering Works
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <ScrollReveal delayMs={0}>
              <div className="group h-full rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#111827]/25 hover:bg-white hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#DC2626] text-xs font-extrabold text-white group-hover-wiggle">
                    01
                  </span>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#DC2626]/70 group-hover-wiggle" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h10M4 18h14" />
                  </svg>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111827]">
                  Pick Your Comics
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                  Filter Phantom, Mandrake, and Popeye editions by format or language (English, Hindi, Bengali) and add to your bag.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={90}>
              <div className="group h-full rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#111827]/25 hover:bg-white hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#166534] text-xs font-extrabold text-white group-hover-wiggle">
                    02
                  </span>
                  <MessageCircle className="h-5 w-5 text-[#166534]/75 group-hover-wiggle" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111827]">
                  Order on WhatsApp
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                  Your selected bag builds a clear message with SKUs, quantities, languages, and totals ready to send with a grown-up.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={180}>
              <div className="group h-full rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#111827]/25 hover:bg-white hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#111827] text-xs font-extrabold text-white group-hover-wiggle">
                    03
                  </span>
                  <Package className="h-5 w-5 text-[#111827]/70 group-hover-wiggle" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111827]">
                  Confirm &amp; Track Delivery
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                  Confirm prepaid UPI or bank transfer details directly on chat. Every order ships safely in rigid comic mailers.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="holiday-ribbon-flow h-2 w-full" />

      <footer className="bg-[#F4F4F5] text-[#111827] border-t border-[#E4E4E7] pb-20 md:pb-0">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <LyfexLogo variant="brand" size="md" showDomain />
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#52525B]">
                Official New Year 2027 store for all 218 licensed Phantom, Mandrake, Flash Gordon, Rip Kirby, Popeye, Simpsons, Shakti Imprints, Illustrated Stories &amp; Merchandise items.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#52525B]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#111827]" aria-hidden="true" />
                  <span>Licensed Print Editions</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Package className="h-4 w-4 text-[#111827]" aria-hidden="true" />
                  <span>Rigid Comic Mailers</span>
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#52525B]">
                Store Sections
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#111827]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('catalogue')}
                    className="hover:text-[#DC2626] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Official Catalogue
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('box-sets')}
                    className="hover:text-[#DC2626] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Collector Box Sets
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('worlds')}
                    className="hover:text-[#DC2626] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Featured Universes
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#52525B]">
                Order Desk
              </h3>
              <p className="mt-3 text-sm font-medium text-[#111827]">
                Panaji, Goa, India
              </p>
              <p className="mt-1 text-xs text-[#52525B]">
                Mon–Sat · 10:00 AM – 7:00 PM IST
              </p>
              <a
                href={quickInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order via WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#E4E4E7] pt-6 text-xs text-[#52525B] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2027 store.lyfexdigital.com · LyfexDigital</p>
            <p>Merry Christmas &amp; Happy New Year 2027 · 218 comics, boxes &amp; gifts in English, Hindi &amp; Bengali.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
