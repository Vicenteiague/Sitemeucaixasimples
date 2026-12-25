import { CloudCheck, TrendingUp } from 'lucide-react';
import { DAILY_MOCKUP_DATA, HERO_MOCKUP_DATA } from '../data/landingContent';
import { clampPercentage, formatBRL, formatTransactionAmount } from '../utils/format';
import { GlassCard } from './GlassCard';

export function MonthlyPhoneMockup() {
  return (
    <GlassCard className="mx-auto w-full max-w-[400px] p-6 sm:p-8" maxTilt={4}>
      <div className="mb-4 flex items-center justify-between gap-2 text-base text-muted">
        <span className="font-medium text-ink/90">{HERO_MOCKUP_DATA.appName}</span>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-verde-brilho">
          <CloudCheck className="h-4 w-4" aria-hidden="true" />
          {HERO_MOCKUP_DATA.syncStatus}
        </span>
      </div>

      <p className="text-base text-muted">{HERO_MOCKUP_DATA.profitLabel}</p>
      <p className="font-display mt-1 text-[clamp(2.25rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink tabular-nums">
        {formatBRL(HERO_MOCKUP_DATA.profitValue, false)}
      </p>
      <p className="mb-6 inline-flex items-center gap-1.5 text-base font-semibold text-verde-brilho">
        <TrendingUp className="h-4 w-4" aria-hidden="true" />
        {HERO_MOCKUP_DATA.trendText}
      </p>

      <div className="mb-6 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
          <span className="block text-base text-muted">{HERO_MOCKUP_DATA.salesLabel}</span>
          <strong className="font-display mt-1 block text-xl font-bold text-ink tabular-nums">
            {formatBRL(HERO_MOCKUP_DATA.salesValue, false)}
          </strong>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
          <span className="block text-base text-muted">{HERO_MOCKUP_DATA.expensesLabel}</span>
          <strong className="font-display mt-1 block text-xl font-bold text-ink tabular-nums">
            {formatBRL(HERO_MOCKUP_DATA.expensesValue, false)}
          </strong>
        </div>
      </div>

      <ul
        aria-label="Últimos lançamentos de exemplo"
        className="divide-y divide-white/[0.08] border-t border-white/[0.08]"
      >
        {HERO_MOCKUP_DATA.transactions.map((tx) => {
          const isPositive = tx.amount >= 0;
          return (
            <li
              key={tx.id}
              className="flex items-center justify-between gap-2 py-3 text-base"
            >
              <span className="text-ink/90">{tx.label}</span>
              <span
                className={`shrink-0 font-semibold tabular-nums ${
                  isPositive ? 'text-verde-brilho' : 'text-negativo'
                }`}
              >
                {formatTransactionAmount(tx.amount)}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-center text-base text-muted">{HERO_MOCKUP_DATA.disclaimer}</p>
    </GlassCard>
  );
}

export function DailyPhoneMockup() {
  const goalWidth = clampPercentage(DAILY_MOCKUP_DATA.goalPercent);

  return (
    <GlassCard className="mx-auto w-full max-w-[400px] p-6 sm:p-8" maxTilt={4}>
      <p className="text-base text-muted">{DAILY_MOCKUP_DATA.profitLabel}</p>
      <p className="font-display mt-1 text-[clamp(2.25rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink tabular-nums">
        {formatBRL(DAILY_MOCKUP_DATA.profitValue, false)}
      </p>
      <p className="mb-4 text-base font-semibold text-verde-brilho">
        {DAILY_MOCKUP_DATA.goalLabel}
      </p>

      <div
        className="mb-6 h-2.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
        role="progressbar"
        aria-valuenow={goalWidth}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso da meta do mês"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-verde to-verde-brilho shadow-[0_0_16px_rgba(36,209,124,0.6)] transition-transform duration-500"
          style={{ width: `${goalWidth}%` }}
        />
      </div>

      <div className="grid grid-cols-2 items-stretch gap-4">
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
          <span className="block text-base text-muted">{DAILY_MOCKUP_DATA.salesLabel}</span>
          <strong className="font-display mt-2 block text-xl font-bold text-ink tabular-nums">
            {formatBRL(DAILY_MOCKUP_DATA.salesValue, false)}
          </strong>
        </div>
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
          <span className="block text-base text-muted">
            {DAILY_MOCKUP_DATA.topProductLabel}
          </span>
          <strong className="font-display mt-2 block text-base font-bold leading-snug text-ink text-balance">
            {DAILY_MOCKUP_DATA.topProductValue}
          </strong>
        </div>
      </div>

      <p className="mt-6 text-center text-base text-muted">{DAILY_MOCKUP_DATA.disclaimer}</p>
    </GlassCard>
  );
}
