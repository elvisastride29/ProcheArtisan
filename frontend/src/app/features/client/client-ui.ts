export function requestPublicationLabel(r: {
  status: string;
  visibility?: string;
  is_open?: boolean;
  moderation_status?: string | null;
}): string {
  const open = r.visibility === 'open' || r.is_open;
  if (open && r.moderation_status === 'pending') {
    return 'En attente de validation';
  }
  if (r.moderation_status === 'rejected') {
    return 'Rejetée';
  }
  if (open && r.moderation_status === 'approved' && r.status === 'pending') {
    return 'Validée';
  }
  return requestStatusLabel(r.status);
}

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

export function publicationBadgeClass(r: {
  status: string;
  visibility?: string;
  is_open?: boolean;
  moderation_status?: string | null;
}): string {
  if ((r.visibility === 'open' || r.is_open) && r.moderation_status === 'pending') {
    return statusBadgeClass('pending');
  }
  if (r.moderation_status === 'rejected') {
    return statusBadgeClass('rejected');
  }
  if ((r.visibility === 'open' || r.is_open) && r.moderation_status === 'approved' && r.status === 'pending') {
    return statusBadgeClass('accepted');
  }
  return statusBadgeClass(r.status);
}

export function statusBadgeClass(status: string): string {
  const base =
    'inline-flex items-center justify-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full font-label-sm text-[11px] sm:text-label-sm font-semibold border whitespace-nowrap shrink-0 max-w-full ';
  switch (status) {
    case 'accepted':
      return base + 'bg-primary/10 text-primary border-primary/20';
    case 'completed':
      return base + 'bg-tertiary-container text-on-tertiary-container border-transparent';
    case 'cancelled':
    case 'rejected':
      return base + 'bg-error-container text-on-error-container border-transparent';
    default:
      return base + 'bg-secondary-container text-on-secondary-container border-transparent';
  }
}

export function serviceIcon(name?: string | null): string {
  const n = (name || '').toLowerCase();
  if (n.includes('plomb')) return 'plumbing';
  if (n.includes('électr') || n.includes('electr')) return 'electric_bolt';
  if (n.includes('clim') || n.includes('froid')) return 'ac_unit';
  if (n.includes('peinture') || n.includes('peint')) return 'format_paint';
  if (n.includes('menuis')) return 'carpenter';
  if (n.includes('maçon') || n.includes('macon')) return 'foundation';
  if (n.includes('carrel')) return 'grid_on';
  return 'handyman';
}

export function apiError(err: { error?: { message?: string; errors?: Record<string, string[]> } }): string {
  const first = err.error?.errors ? Object.values(err.error.errors)[0]?.[0] : undefined;
  return first || err.error?.message || 'Action impossible.';
}

export function todayLabel(): string {
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}
