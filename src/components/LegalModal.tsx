import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCS, WHATSAPP_URL, type LegalDocKey } from '../data/landingContent';

interface LegalModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!docKey) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [docKey, onClose]);

  if (!docKey) return null;

  const doc = LEGAL_DOCS[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="w-full max-w-[600px] rounded-3xl border border-white/[0.14] bg-obsidian-elevado/95 p-6 shadow-[0_32px_80px_rgba(0,0,0,0.7)] backdrop-blur-xl md:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-base font-semibold text-verde-brilho">{doc.updatedAt}</p>
            <h2 id="legal-modal-title" className="font-display mt-1 text-2xl font-bold text-ink">
              {doc.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Fechar ${doc.title}`}
            className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-muted transition-colors duration-300 hover:border-verde-brilho/40 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-brilho"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 text-base leading-relaxed text-muted">
          {doc.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.1] pt-6">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.04] px-6 text-base font-semibold text-ink transition-colors duration-300 hover:border-verde-brilho/50 hover:bg-white/[0.08] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-brilho"
          >
            Falar no WhatsApp
          </a>
          <button
            type="button"
            onClick={onClose}
            className="btn-shimmer inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-verde-brilho via-verde-medio to-verde px-7 text-base font-bold text-[#04140c] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-brilho"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
