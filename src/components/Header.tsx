import { APP_URL, NAV_LINKS } from '../data/landingContent';

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-obsidian/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-4 py-3 md:px-6 lg:gap-8">
        <a
          href="#topo"
          className="font-display shrink-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-ink transition-colors duration-300 hover:text-verde-brilho focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-brilho sm:text-xl"
        >
          Meu Caixa <span className="text-verde-brilho">Simples</span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-base font-medium text-muted transition-colors duration-300 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-brilho"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="shrink-0">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-verde-medio via-verde to-verde-escuro px-6 text-base font-semibold text-white shadow-[0_8px_28px_rgba(10,122,66,0.38)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(36,209,124,0.32)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-brilho"
          >
            Testar grátis
          </a>
        </div>
      </div>
    </header>
  );
}
