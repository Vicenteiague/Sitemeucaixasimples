import { APP_URL } from '../data/landingContent';
import { ScrollReveal } from './ScrollReveal';

export function PromoSection() {
  return (
    <section className="py-[72px] lg:py-[120px]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <ScrollReveal>
          <div className="glass-panel relative overflow-hidden rounded-[32px] px-6 py-12 text-center md:px-12 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-verde-brilho/20 blur-[100px]"
            />

            <div className="relative z-10">
              <h2 className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-ink text-balance">
                Promoção de lançamento
              </h2>
              <p className="font-display mt-4 mb-3 bg-gradient-to-r from-verde-brilho via-[#6cf0aa] to-verde-medio bg-clip-text text-[clamp(2.5rem,6vw,3.75rem)] font-extrabold leading-none tracking-[-0.03em] text-transparent tabular-nums">
                7 dias grátis
              </p>
              <p className="mx-auto mb-8 max-w-[580px] text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed text-muted">
                Teste completo, sem cartão de crédito. Depois,{' '}
                <strong className="font-semibold text-ink">R$ 29,90/mês</strong>, cancele quando
                quiser, sem multa e sem fidelidade.
              </p>
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex min-h-[56px] items-center justify-center rounded-full bg-gradient-to-r from-verde-brilho via-verde-medio to-verde px-10 text-base font-bold text-[#04140c] shadow-[0_12px_36px_rgba(36,209,124,0.32)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_44px_rgba(36,209,124,0.44)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-brilho sm:text-lg"
              >
                Começar meu teste grátis
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
