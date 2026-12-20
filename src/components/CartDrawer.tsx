import { useEffect, useState } from 'react';
import { Check, ChevronDown, Copy, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { CartItem, CustomerDetails } from '../types';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  calculateShipping,
  formatINR,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  customer: CustomerDetails;
  storeWhatsApp: string;
  onClose: () => void;
  onUpdateQty: (comicId: string, language: string, delta: number) => void;
  onRemoveItem: (comicId: string, language: string) => void;
  onCustomerChange: (next: CustomerDetails) => void;
  onStoreWhatsAppChange: (digits: string) => void;
  onClearBag: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  customer,
  storeWhatsApp,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCustomerChange,
  onStoreWhatsAppChange,
  onClearBag,
}: CartDrawerProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [showStoreNumber, setShowStoreNumber] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shipping = calculateShipping(subtotal);
  const grandTotal = subtotal + shipping;
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const orderMessage = buildCartWhatsAppMessage(items, customer);
  const whatsappUrl = buildWhatsAppUrl(storeWhatsApp, orderMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and WhatsApp Checkout"
    >
      <div
        className="animate-backdrop-fade absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="animate-drawer-in relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E4E4E7] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E4E4E7] px-5 py-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#111827]">
              Your Bag ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>
            <p className="text-xs text-[#52525B]">Compiles directly into WhatsApp order chat</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E4E7] text-[#111827] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="border-b border-[#E4E4E7] bg-[#F4F4F5] px-5 py-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#111827]">
                {remainingForFreeShip === 0
                  ? 'Free shipping unlocked on this order'
                  : `Add ${formatINR(remainingForFreeShip)} more for free shipping`}
              </span>
              <span className="font-mono text-[#52525B] tabular-nums">{progressPct}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E4E4E7]">
              <div
                className="progress-stripe h-full bg-[#15803D] transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center animate-fade-up">
              <svg
                viewBox="0 0 80 80"
                className="animate-float-slow mb-4 h-20 w-20 text-[#DC2626]"
                aria-hidden="true"
              >
                <rect x="16" y="24" width="48" height="42" rx="10" fill="#FEF2F2" stroke="currentColor" strokeWidth="3" />
                <path d="M29 24v-4a11 11 0 0122 0v4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <circle cx="33" cy="43" r="2.5" fill="#111827" />
                <circle cx="47" cy="43" r="2.5" fill="#111827" />
                <path d="M33 52q7 6 14 0" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <p className="font-display text-xl font-bold text-[#111827]">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-[26ch] text-sm text-[#52525B]">
                Add any Phantom, Mandrake, or Popeye edition to generate a pre-filled WhatsApp order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="btn-shine mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-[#DC2626] px-5 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#B91C1C] active:scale-95 cursor-pointer"
              >
                Browse Comics
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#E4E4E7] border-b border-[#E4E4E7]">
                {items.map((item, idx) => (
                  <li
                    key={`${item.comicId}-${item.language}`}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className="animate-fade-up flex gap-3.5 py-4 first:pt-0"
                  >
                    <div
                      className="h-20 w-14 shrink-0 overflow-hidden rounded-md border border-[#E4E4E7]"
                      style={{ backgroundColor: item.accentHex }}
                    >
                      {item.coverImage ? (
                        <img
                          src={item.coverImage}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center px-1 text-center font-mono text-[10px] text-white">
                          {item.issueNumber ?? item.sku}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[#111827] truncate">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#52525B]">
                            {item.language} · {item.sku}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.comicId, item.language)}
                          aria-label={`Remove ${item.title}`}
                          className="p-1 text-[#71717A] hover:text-[#DC2626] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#D4D4D8] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.comicId, item.language, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 items-center justify-center text-[#111827] hover:bg-[#F4F4F5] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span key={item.quantity} className="w-8 text-center font-mono text-xs font-bold text-[#111827] tabular-nums animate-pop-in">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.comicId, item.language, 1)}
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 items-center justify-center text-[#111827] hover:bg-[#F4F4F5] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-semibold text-[#111827] tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-[#111827]">
                    Delivery Details (Added to WhatsApp Text)
                  </h3>
                  <button
                    type="button"
                    onClick={onClearBag}
                    className="text-xs text-[#71717A] hover:text-[#DC2626] cursor-pointer"
                  >
                    Clear Bag
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={customer.fullName}
                    onChange={(e) => onCustomerChange({ ...customer, fullName: e.target.value })}
                    className="col-span-2 min-h-[42px] rounded-lg border border-[#D4D4D8] bg-white px-3 text-sm text-[#111827] placeholder:text-[#71717A] focus:border-[#111827] focus:outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile / WhatsApp No."
                    value={customer.phone}
                    onChange={(e) => onCustomerChange({ ...customer, phone: e.target.value })}
                    className="col-span-2 min-h-[42px] rounded-lg border border-[#D4D4D8] bg-white px-3 text-sm text-[#111827] placeholder:text-[#71717A] focus:border-[#111827] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="City & State"
                    value={customer.city}
                    onChange={(e) => onCustomerChange({ ...customer, city: e.target.value })}
                    className="min-h-[42px] rounded-lg border border-[#D4D4D8] bg-white px-3 text-sm text-[#111827] placeholder:text-[#71717A] focus:border-[#111827] focus:outline-none"
                  />
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="PIN Code"
                    value={customer.pinCode}
                    onChange={(e) => onCustomerChange({ ...customer, pinCode: e.target.value })}
                    className="min-h-[42px] rounded-lg border border-[#D4D4D8] bg-white px-3 text-sm text-[#111827] placeholder:text-[#71717A] focus:border-[#111827] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs text-[#52525B] mb-1.5">
                    Preferred Prepaid Payment
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-[#F4F4F5] p-1">
                    {(['UPI', 'Bank Transfer'] as const).map((method) => {
                      const active = customer.paymentMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => onCustomerChange({ ...customer, paymentMethod: method })}
                          className={`min-h-[36px] rounded-md px-2 text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#111827] text-white'
                              : 'text-[#52525B] hover:text-[#111827]'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <textarea
                  rows={2}
                  placeholder="Optional note (gift wrap, alternate language, courier preference)"
                  value={customer.note}
                  onChange={(e) => onCustomerChange({ ...customer, note: e.target.value })}
                  className="w-full rounded-lg border border-[#D4D4D8] bg-white px-3 py-2 text-sm text-[#111827] placeholder:text-[#71717A] focus:border-[#111827] focus:outline-none"
                />
              </div>

              <div className="space-y-2 border-t border-[#E4E4E7] pt-3">
                <button
                  type="button"
                  onClick={() => setShowPreview((v) => !v)}
                  className="flex w-full items-center justify-between text-xs font-semibold text-[#52525B] hover:text-[#111827] cursor-pointer"
                >
                  <span>Preview Pre-Filled WhatsApp Message</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${showPreview ? 'rotate-180' : ''}`}
                  />
                </button>
                {showPreview && (
                  <pre className="animate-fade-up whitespace-pre-wrap rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] p-3 font-mono text-[11px] leading-relaxed text-[#111827]">
                    {orderMessage}
                  </pre>
                )}

                <button
                  type="button"
                  onClick={() => setShowStoreNumber((v) => !v)}
                  className="flex w-full items-center justify-between text-xs font-medium text-[#52525B] hover:text-[#111827] cursor-pointer"
                >
                  <span>Official Store WhatsApp: +{storeWhatsApp}</span>
                  <span className="underline underline-offset-2 text-[#DC2626]">Edit</span>
                </button>
                {showStoreNumber && (
                  <div className="pt-1">
                    <input
                      type="tel"
                      value={storeWhatsApp}
                      onChange={(e) => onStoreWhatsAppChange(e.target.value.replace(/\D/g, ''))}
                      placeholder="Country code + number (e.g. 919822000000)"
                      className="min-h-[38px] w-full rounded-md border border-[#D4D4D8] bg-white px-3 font-mono text-xs text-[#111827] focus:border-[#111827] focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E4E4E7] bg-white px-5 py-4 pb-safe">
            <div className="space-y-1 text-sm mb-3">
              <div className="flex justify-between text-[#52525B]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#52525B]">
                <span>Shipping</span>
                <span className="font-mono tabular-nums">
                  {shipping === 0 ? 'Free' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E4E4E7] pt-2 text-base font-bold text-[#111827]">
                <span>Estimated Total</span>
                <span key={grandTotal} className="font-mono tabular-nums animate-pop-in">{formatINR(grandTotal)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-bold text-white transition-all hover:bg-[#166534] active:scale-95"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Order via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy formatted order message"
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg border border-[#D4D4D8] bg-white px-3.5 text-xs font-semibold text-[#111827] hover:border-[#111827] cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="h-4 w-4 text-[#15803D]" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
