export function requestStatusLabel(status: string): string {
  const map: Record<string, string> = {
    pending: 'En attente',
    accepted: 'Acceptée',
    rejected: 'Refusée',
    completed: 'Terminée',
    cancelled: 'Annulée',
  };
  return map[status] ?? status;
}

export function statusBadgeClass(status: string): string {
  const base = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ';
  switch (status) {
    case 'accepted':
      return base + 'bg-emerald-50 text-brand-800 border-emerald-200';
    case 'completed':
      return base + 'bg-indigo-50 text-indigo-800 border-indigo-200';
    case 'cancelled':
    case 'rejected':
      return base + 'bg-rose-50 text-rose-800 border-rose-200';
    default:
      return base + 'bg-amber-50 text-amber-800 border-amber-200';
  }
}

export function initials(name?: string | null): string {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) {
    return '—';
  }
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');
}

export function todayLabel(): string {
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

export function apiError(err: { error?: { message?: string; errors?: Record<string, string[]> } }): string {
  const first = err.error?.errors ? Object.values(err.error.errors)[0]?.[0] : undefined;
  return first || err.error?.message || 'Action impossible.';
}

export function formatFcfa(amount?: number | string | null, currency = 'FCFA'): string {
  const value = Number(amount ?? 0);
  return `${Math.round(value).toLocaleString('fr-FR')} ${currency}`;
}

export function quotaLabel(used: number, max: number | null | undefined): string {
  return max == null ? `${used} · illimité` : `${used} / ${max}`;
}

export function quotaPercent(used: number, max: number | null | undefined): number {
  if (max == null) {
    return 100;
  }
  if (max <= 0) {
    return 100;
  }
  return Math.min(100, Math.round((used / max) * 100));
}

export function quotaReached(used: number, max: number | null | undefined): boolean {
  return max != null && used >= max;
}
