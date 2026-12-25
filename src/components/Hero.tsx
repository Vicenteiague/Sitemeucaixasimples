import { Check } from 'lucide-react';
import { APP_URL, OFFER_HIGHLIGHTS } from '../data/landingContent';
import { useParallax } from '../hooks/useMotion';
import { MonthlyPhoneMockup } from './PhoneMockup';

export function Hero() {
  const mockupParallax = useParallax(-0.045, 24);
  const orbParallax = useParallax(0.06, 36);

  return (
    <section
      id="topo"
      className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden py-[72px] lg:py-[96px]"
    >
      {/* Slow-moving ambient brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ transform: orbParallax ? `translate3d(0, ${orbParallax}px, 0)` : undefined }}
      >
        <div className="ambient-orb-a absolute -top-28 left-1/4 h-[420px] w-[420px] rounded-full bg-verde/30 blur-[110px] md:h-[560px] md:w-[560px] md:blur-[140px]" />
        <div className="ambient-orb-b absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-verde-brilho/16 blur-[100px] md:h-[480px] md:w-[480px] md:blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-verde-brilho/30 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 px-4 md:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <div>
          <p className="hero-stagger hero-delay-1 mb-4 text-base font-semibold text-verde-brilho">
            Para pequenos empreendedores
          </p>

          <h1 className="hero-stagger hero-delay-2 font-display mb-6 max-w-2xl text-[clamp(2rem,3.9vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-ink text-balance">
            O controle financeiro do seu negócio,{' '}
            <br className="hidden sm:inline" />
            <em className="bg-gradient-to-r from-verde-brilho via-[#5ae69f] to-verde-medio bg-clip-text not-italic text-transparent">
              na palma da sua mão.
            </em>
          </h1>

          <p className="hero-stagger hero-delay-3 mb-8 max-w-[540px] text-[clamp(1rem,1.4vw,1.25rem)] leading-relaxed text-muted">
            Registre vendas, despesas e Pix em segundos. Saiba quanto está lucrando todos os dias,
            direto do seu celular, mesmo sem internet.
          </p>

          <div className="hero-stagger hero-delay-4 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex min-h-[56px] items-center justify-center rounded-full bg-gradient-to-r from-verde-brilho via-verde-medio to-verde px-8 text-base font-bold text-[#04140c] shadow-[0_12px_36px_rgba(36,209,124,0.3)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_44px_rgba(36,209,124,0.42)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-brilho sm:text-lg"
            >
              Começar 7 dias grátis
            </a>

            <a
              href="#como-funciona"
              className="inline-flex min-h-[56px] items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.04] px-8 text-base font-semibold text-ink backdrop-blur-md transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-verde-brilho/50 hover:bg-white/[0.08] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-brilho sm:text-lg"
            >
              Como funciona
            </a>
          </div>

          <ul className="hero-stagger hero-delay-5 mt-8 grid max-w-[480px] grid-cols-1 gap-x-6 gap-y-3 text-base font-medium text-ink/90 sm:grid-cols-2">
            {OFFER_HIGHLIGHTS.map((item) => (
              <li key={item} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <Check
                  className="h-5 w-5 shrink-0 text-verde-brilho stroke-[2.5]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="hero-stagger hero-delay-6 mt-4 text-base text-muted">
            Depois do teste, <strong className="font-semibold text-ink">R$ 29,90/mês</strong>. Sem
            fidelidade.
          </p>
        </div>

        <div
          className="hero-stagger hero-delay-4"
          style={{
            transform: mockupParallax ? `translate3d(0, ${mockupParallax}px, 0)` : undefined,
          }}
        >
          <MonthlyPhoneMockup />
        </div>
      </div>
    </section>
  );
}
