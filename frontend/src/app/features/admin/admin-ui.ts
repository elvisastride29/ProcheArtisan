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

export function apiError(err: { error?: { message?: string; errors?: Record<string, string[]> } }): string {
  const first = err.error?.errors ? Object.values(err.error.errors)[0]?.[0] : undefined;
  return first || err.error?.message || 'Action impossible.';
}
