import { STEPS } from '../data/landingContent';
import { GlassCard } from './GlassCard';
import { ScrollReveal } from './ScrollReveal';

export function StepsSection() {
  return (
    <section id="como-funciona" className="scroll-mt-20 py-[72px] lg:py-[120px]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <ScrollReveal>
          <h2 className="font-display mb-4 text-center text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-ink text-balance">
            Comece em 3 passos
          </h2>
          <p className="mx-auto mb-12 max-w-[640px] text-center text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted lg:mb-16">
            Sem instalação complicada e sem cartão de crédito para testar.
          </p>
        </ScrollReveal>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <ScrollReveal key={step.number} delayMs={index * 80} className="h-full">
              <GlassCard as="li" className="flex h-full flex-col items-center p-8 text-center">
                <div className="font-display mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-verde-brilho via-verde-medio to-verde-escuro text-2xl font-extrabold text-[#04140c] shadow-[0_0_28px_rgba(36,209,124,0.32)] tabular-nums">
                  {step.number}
                </div>
                <h3 className="font-display mb-3 text-xl font-bold text-ink">{step.title}</h3>
                <p className="text-base leading-relaxed text-muted">{step.description}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
