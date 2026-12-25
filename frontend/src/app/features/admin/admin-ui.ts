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

export function verificationLabel(status: string): string {
  const map: Record<string, string> = {
    pending: 'En attente',
    verified: 'Vérifié',
    rejected: 'Refusé',
    suspended: 'Suspendu',
  };
  return map[status] ?? status;
}

export function accountStatusLabel(status: string): string {
  return status === 'suspended' ? 'Suspendu' : 'Actif';
}

export function moderationLabel(status: string): string {
  const map: Record<string, string> = {
    published: 'Publié',
    hidden: 'Masqué',
    pending: 'En attente',
  };
  return map[status] ?? status;
}

export function requestModerationLabel(status?: string | null): string {
  const map: Record<string, string> = {
    pending: 'En attente de validation',
    approved: 'Validée',
    rejected: 'Rejetée',
  };
  return map[status || ''] ?? (status || '—');
}

export function subscriptionLabel(status: string): string {
  const map: Record<string, string> = {
    active: 'Actif',
    pending: 'En attente',
    expired: 'Expiré',
    cancelled: 'Annulé',
  };
  return map[status] ?? status;
}

export function initials(first?: string | null, last?: string | null, fallback = '?'): string {
  const a = (first || '').trim().charAt(0);
  const b = (last || '').trim().charAt(0);
  const value = `${a}${b}`.toUpperCase();
  return value || fallback;
}

export function apiError(err: { error?: { message?: string; errors?: Record<string, string[]> } }): string {
  const first = err.error?.errors ? Object.values(err.error.errors)[0]?.[0] : undefined;
  return first || err.error?.message || 'Action impossible.';
}

export function matchesQuery(parts: Array<string | number | null | undefined>, q: string): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) {
    return true;
  }
  return parts
    .filter((part) => part !== null && part !== undefined && part !== '')
    .join(' ')
    .toLowerCase()
    .includes(needle);
}

export function uniqueSorted(values: Array<string | null | undefined>): string[] {
  return [...new Set(values.map((v) => (v || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));
}

export function downloadCsv(filename: string, headers: string[], rows: Array<Array<string | number | null | undefined>>): void {
  const escape = (value: string | number | null | undefined): string => {
    const text = value == null ? '' : String(value);
    if (/[;"\n\r]/.test(text)) {
      return `"${text.replace(/"/g, '""')}"`;
    }
    return text;
  };
  const csv = [headers.map(escape).join(';'), ...rows.map((row) => row.map(escape).join(';'))].join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function csvStamp(prefix: string): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${prefix}-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.csv`;
}

export class AdminPager {
  page = 1;
  perPage = 10;

  resetPage(): void {
    this.page = 1;
  }

  setPerPage(value: string | number): void {
    this.perPage = Number(value) || 10;
    this.page = 1;
  }

  slice<T>(items: T[]): T[] {
    const start = (this.page - 1) * this.perPage;
    return items.slice(start, start + this.perPage);
  }

  totalPages(total: number): number {
    return Math.max(1, Math.ceil((total || 0) / this.perPage));
  }

  from(total: number): number {
    return total ? (this.page - 1) * this.perPage + 1 : 0;
  }

  to(total: number): number {
    return Math.min(total, this.page * this.perPage);
  }

  pages(total: number): number[] {
    const max = this.totalPages(total);
    const start = Math.max(1, this.page - 2);
    const end = Math.min(max, start + 4);
    const from = Math.max(1, end - 4);
    return Array.from({ length: end - from + 1 }, (_, i) => from + i);
  }

  prev(): void {
    this.page = Math.max(1, this.page - 1);
  }

  next(total: number): void {
    this.page = Math.min(this.totalPages(total), this.page + 1);
  }

  go(n: number): void {
    this.page = n;
  }
}
