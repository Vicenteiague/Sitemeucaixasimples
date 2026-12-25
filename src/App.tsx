import { useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { FaqSection } from './components/FaqSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalModal } from './components/LegalModal';
import { PromoSection } from './components/PromoSection';
import { StepsSection } from './components/StepsSection';
import type { LegalDocKey } from './data/landingContent';

export default function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  return (
    <div className="min-h-screen bg-obsidian text-ink selection:bg-verde-brilho/30 selection:text-ink">
      <Header />
      <main>
        <Hero />
        <FeaturesSection />
        <BenefitsSection />
        <StepsSection />
        <PromoSection />
        <FaqSection />
      </main>
      <Footer onOpenLegal={setActiveLegalDoc} />
      <LegalModal docKey={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
    </div>
  );
}
