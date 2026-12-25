import { Check } from 'lucide-react';
import { BENEFITS } from '../data/landingContent';
import { DailyPhoneMockup } from './PhoneMockup';
import { ScrollReveal } from './ScrollReveal';

export function BenefitsSection() {
  return (
    <section
      id="beneficios"
      className="relative scroll-mt-20 overflow-hidden bg-obsidian-elevado/80 py-[72px] lg:py-[120px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-verde-brilho/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-verde-brilho/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-verde/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          <h2 className="font-display mb-8 text-left text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-ink text-balance">
            Pare de adivinhar. Saiba quanto lucra.
          </h2>
          <ul className="space-y-5">
            {BENEFITS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 text-[clamp(1rem,1.2vw,1.125rem)] leading-snug text-ink/95"
              >
                <span
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-verde-brilho/40 bg-verde-claro text-verde-brilho"
                  aria-hidden="true"
                >
                  <Check className="h-4 w-4 stroke-[2.75]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <DailyPhoneMockup />
        </ScrollReveal>
      </div>
    </section>
  );
}
