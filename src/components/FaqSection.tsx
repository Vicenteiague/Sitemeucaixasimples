import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/landingContent';
import { ScrollReveal } from './ScrollReveal';

export function FaqSection() {
  return (
    <section id="duvidas" className="scroll-mt-20 pb-[72px] lg:pb-[120px]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <ScrollReveal>
          <h2 className="font-display mb-4 text-center text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-ink text-balance">
            Perguntas frequentes
          </h2>
          <p className="mx-auto mb-12 max-w-[640px] text-center text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted lg:mb-16">
            O que os pequenos empreendedores mais perguntam antes de começar.
          </p>
        </ScrollReveal>

        <div className="mx-auto max-w-[784px] space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <ScrollReveal key={item.id} delayMs={index * 50}>
              <details className="group glass-panel rounded-2xl px-6 py-5 transition-[border-color,box-shadow] duration-300 open:border-verde-brilho/40">
                <summary className="font-display flex min-h-[32px] cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-brilho sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-180 group-open:text-verde-brilho"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 pr-6 text-base leading-relaxed text-muted">{item.answer}</p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
