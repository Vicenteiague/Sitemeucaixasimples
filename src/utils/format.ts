export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export function formatBRL(value: number, includeCents = true): string {
  const absolute = Math.abs(value);
  const formatted = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: includeCents ? 2 : 0,
    maximumFractionDigits: includeCents ? 2 : 0,
  }).format(absolute);

  if (value < 0) {
    return `− ${formatted}`;
  }
  return formatted;
}

export function formatTransactionAmount(amount: number): string {
  if (amount > 0) {
    return `+ ${formatBRL(amount, true)}`;
  }
  if (amount < 0) {
    return `− ${formatBRL(Math.abs(amount), true)}`;
  }
  return formatBRL(0, true);
}

export function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}
