import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { ComicItem, LanguageOption } from '../types';
import {
  buildSingleItemWhatsAppMessage,
  buildWhatsAppUrl,
  formatINR,
} from '../utils/whatsapp';
import { ComicCover } from './ComicCover';

interface ProductModalProps {
  comic: ComicItem | null;
  storeWhatsApp: string;
  onClose: () => void;
  onAddToBag: (comic: ComicItem, language: LanguageOption, quantity: number) => void;
}

export function ProductModal({
  comic,
  storeWhatsApp,
  onClose,
  onAddToBag,
}: ProductModalProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption>('English');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (comic) {
      setSelectedLanguage(comic.languages[0]);
      setQuantity(1);
      setAddedFeedback(false);
      setCopied(false);
    }
  }, [comic]);

  useEffect(() => {
    if (!comic) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [comic, onClose]);

  if (!comic) return null;

  const message = buildSingleItemWhatsAppMessage(
    comic.title,
    comic.sku,
    selectedLanguage,
    comic.price,
    quantity
  );
  const whatsappUrl = buildWhatsAppUrl(storeWhatsApp, message);

  const handleAdd = () => {
    onAddToBag(comic, selectedLanguage, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="animate-backdrop-fade absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-modal-pop relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-[#E4E4E7] bg-white shadow-2xl sm:rounded-2xl">
        <div className="flex justify-center pt-3 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-[#D4D4D8]" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#111827] transition-colors hover:bg-[#111827] hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="overflow-y-auto p-5 sm:p-8">
          <div className="grid gap-6 sm:grid-cols-12 sm:gap-8">
            <div className="mx-auto w-full max-w-[220px] sm:col-span-5 sm:max-w-none">
              <div className="animate-float-slow rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-3 shadow-md">
                <ComicCover comic={comic} priority />
              </div>
            </div>

            <div className="flex flex-col sm:col-span-7">
              <p className="text-xs font-medium text-[#52525B]">
                {comic.franchiseLabel} · {comic.format} · SKU {comic.sku}
              </p>

              <h2
                id="product-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-extrabold leading-tight text-[#111827]"
              >
                {comic.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#52525B]">{comic.subtitle}</p>

              <div className="mt-4 flex items-baseline gap-2.5 border-b border-[#E4E4E7] pb-4">
                <span className="font-mono text-2xl font-semibold text-[#111827] tabular-nums">
                  {formatINR(comic.price)}
                </span>
                {comic.mrp > comic.price && (
                  <>
                    <span className="font-mono text-sm text-[#71717A] line-through tabular-nums">
                      {formatINR(comic.mrp)}
                    </span>
                    <span className="text-xs font-semibold text-[#15803D] tabular-nums">
                      Save {formatINR(comic.mrp - comic.price)}
                    </span>
                  </>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                {comic.description}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-y-2 border-y border-[#E4E4E7] py-3 text-xs">
                <div>
                  <span className="text-[#52525B]">Publisher: </span>
                  <span className="font-semibold text-[#111827]">{comic.publisher}</span>
                </div>
                <div>
                  <span className="text-[#52525B]">Language: </span>
                  <span className="font-semibold text-[#111827]">{comic.languages.join(', ')}</span>
                </div>
                {comic.isbn && (
                  <div className="col-span-2">
                    <span className="text-[#52525B]">ISBN-13: </span>
                    <span className="font-mono font-semibold text-[#111827] tabular-nums">{comic.isbn}</span>
                  </div>
                )}
                {comic.pages && (
                  <div>
                    <span className="text-[#52525B]">Extent: </span>
                    <span className="font-mono font-semibold text-[#111827] tabular-nums">{comic.pages} pp</span>
                  </div>
                )}
                {comic.binding && (
                  <div>
                    <span className="text-[#52525B]">Format: </span>
                    <span className="font-semibold text-[#111827]">{comic.binding}</span>
                  </div>
                )}
              </div>

              <div className="mt-5">
                <p className="text-xs font-bold text-[#111827] mb-2">
                  Pick a Language
                </p>
                <div className="flex flex-wrap gap-2">
                  {comic.languages.map((lang) => {
                    const isSelected = selectedLanguage === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setSelectedLanguage(lang)}
                        className={`min-h-[44px] rounded-xl border px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#111827] bg-[#111827] text-white'
                            : 'border-[#D4D4D8] bg-white text-[#111827] hover:border-[#111827]'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs font-bold text-[#111827]">How Many?</span>
                <div className="inline-flex items-center rounded-xl border border-[#D4D4D8] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#111827] hover:bg-[#F4F4F5] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span key={quantity} className="w-10 text-center font-mono text-sm font-bold text-[#111827] tabular-nums animate-pop-in">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#111827] hover:bg-[#F4F4F5] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`btn-shine inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all active:scale-95 cursor-pointer ${
                    addedFeedback
                      ? 'bg-[#15803D] text-white animate-pop-in'
                      : 'bg-[#111827] text-white hover:bg-[#DC2626]'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Add to Bag · {formatINR(comic.price * quantity)}</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-bold text-white transition-all hover:bg-[#166534] active:scale-95"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Order via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy WhatsApp order message"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-[#D4D4D8] bg-white px-3.5 text-xs font-semibold text-[#111827] hover:border-[#111827] cursor-pointer whitespace-nowrap"
                  >
                    {copied ? <Check className="h-4 w-4 text-[#15803D]" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
