import {
  BarChart3,
  Calculator,
  CloudUpload,
  Package,
  Wallet,
  WifiOff,
  type LucideIcon,
} from 'lucide-react';
import { FEATURES, type FeatureIconKey } from '../data/landingContent';
import { GlassCard } from './GlassCard';
import { ScrollReveal } from './ScrollReveal';

const ICON_MAP: Record<FeatureIconKey, LucideIcon> = {
  wallet: Wallet,
  package: Package,
  calculator: Calculator,
  chart: BarChart3,
  cloud: CloudUpload,
  'wifi-off': WifiOff,
};

export function FeaturesSection() {
  return (
    <section id="recursos" className="relative scroll-mt-20 py-[72px] lg:py-[120px]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <ScrollReveal>
          <h2 className="font-display mb-4 text-center text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-ink text-balance">
            Tudo que você precisa, nada que atrapalhe.
          </h2>
          <p className="mx-auto mb-12 max-w-[640px] text-center text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted lg:mb-16">
            Feito para quem vende todo dia e não tem tempo para planilha complicada.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <ScrollReveal key={feature.id} delayMs={index * 60} className="h-full">
                <GlassCard as="article" className="flex h-full flex-col p-8">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-verde-brilho/25 bg-verde-claro text-verde-brilho shadow-[0_0_24px_rgba(36,209,124,0.14)]">
                    <Icon className="h-6 w-6 stroke-[2]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mb-3 text-xl font-bold text-ink">{feature.title}</h3>
                  <p className="text-base leading-relaxed text-muted">{feature.description}</p>
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
