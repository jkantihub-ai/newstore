import { MessageCircle, Package, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  storeWhatsApp: string;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ storeWhatsApp, onNavigate }: FooterProps) {
  const quickInquiryUrl = buildWhatsAppUrl(
    storeWhatsApp,
    'Hello Lyfex Comics, I have a question about availability for Phantom, Mandrake, or Popeye editions.'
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

          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            <div className="border-t-2 border-[#111827] pt-4">
              <p className="font-mono text-xs font-semibold text-[#DC2626] tabular-nums">01</p>
              <h3 className="mt-2 text-base font-bold text-[#111827]">
                Pick Your Issues
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                Filter Phantom, Mandrake, and Popeye editions by format or language (English, Hindi, Bengali) and add to your bag.
              </p>
            </div>
            <div className="border-t-2 border-[#111827] pt-4">
              <p className="font-mono text-xs font-semibold text-[#DC2626] tabular-nums">02</p>
              <h3 className="mt-2 text-base font-bold text-[#111827]">
                Click Order via WhatsApp
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                Your selected cart compiles into a formatted message with SKUs, quantities, languages, and totals inside WhatsApp.
              </p>
            </div>
            <div className="border-t-2 border-[#111827] pt-4">
              <p className="font-mono text-xs font-semibold text-[#DC2626] tabular-nums">03</p>
              <h3 className="mt-2 text-base font-bold text-[#111827]">
                Confirm &amp; Track Delivery
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                Confirm prepaid UPI or bank transfer details directly on chat (no COD). Every order ships safely in rigid comic mailers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#F4F4F5] text-[#111827] border-t border-[#E4E4E7] pb-20 md:pb-0">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <p className="font-display text-2xl font-extrabold tracking-tight text-[#111827]">
                Lyfex Comics
              </p>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#52525B]">
                Official New Year 2027 flagship store synced with store.lyfexdigital.com for licensed Phantom, Mandrake the Magician, and Popeye comic editions.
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
            <p>© 2027 Lyfex Comics · Synced with store.lyfexdigital.com</p>
            <p>Happy New Year 2027 · Licensed Phantom, Mandrake &amp; Popeye editions.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
