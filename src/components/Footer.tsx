import { MessageCircle } from 'lucide-react';
import {
  APP_URL,
  NAV_LINKS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  type LegalDocKey,
} from '../data/landingContent';

interface FooterProps {
  onOpenLegal: (doc: LegalDocKey) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-obsidian-elevado">
      {/* Luminous brand hairline at top of footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-verde-brilho/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-28 w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-verde-brilho/15 blur-[70px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-16 md:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-16">
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight text-ink">
              Meu Caixa <span className="text-verde-brilho">Simples</span>
            </p>
            <p className="mt-3 max-w-[380px] text-base leading-relaxed text-muted">
              Controle financeiro para pequenos empreendedores. 7 dias grátis, sem cartão de
              crédito. Depois, R$ 29,90/mês.
            </p>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-verde-brilho via-verde-medio to-verde px-7 text-base font-bold text-[#04140c] shadow-[0_8px_28px_rgba(36,209,124,0.24)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(36,209,124,0.36)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-brilho"
            >
              Começar 7 dias grátis
            </a>
          </div>

          <div>
            <h2 className="font-display mb-4 text-base font-bold text-ink">Navegação</h2>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[40px] items-center text-base text-muted transition-colors duration-300 hover:text-verde-brilho focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-brilho"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display mb-4 text-base font-bold text-ink">Contato e legal</h2>
            <ul className="space-y-2">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-base font-medium text-ink transition-colors duration-300 hover:text-verde-brilho focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-brilho"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 text-verde-brilho" aria-hidden="true" />
                  <span>Suporte no WhatsApp</span>
                </a>
                <p className="pl-7 text-base text-muted tabular-nums">{WHATSAPP_DISPLAY}</p>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('termos')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center text-base text-muted transition-colors duration-300 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-brilho"
                >
                  Termos de Uso
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacidade')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center text-base text-muted transition-colors duration-300 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-brilho"
                >
                  Privacidade
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.08] pt-8 text-base text-muted">
          <p>
            <strong className="font-semibold text-ink">Meu Caixa Simples</strong> · Controle
            financeiro para pequenos empreendedores
          </p>
        </div>
      </div>
    </footer>
  );
}
