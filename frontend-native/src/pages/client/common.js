// Libellés et couleurs de l'espace client (repris de client-ui.ts).
import { auth } from '../../auth/auth.js';
import { session } from '../../auth/session.js';
import { createView } from '../../utils/component.js';

const STATUS = { pending: 'En attente', accepted: 'Acceptée', rejected: 'Refusée', completed: 'Terminée', cancelled: 'Annulée' };
const isOpen = (request) => request.visibility === 'open' || request.is_open;

export const statusLabel = (status) => STATUS[status] ?? status;

export function publicationLabel(request) {
  if (isOpen(request) && request.moderation_status === 'pending') return 'En attente de validation';
  if (request.moderation_status === 'rejected') return 'Rejetée';
  if (isOpen(request) && request.moderation_status === 'approved' && request.status === 'pending') return 'Validée';
  return statusLabel(request.status);
}

export function statusBadgeClass(status) {
  const base = 'inline-flex items-center justify-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full font-label-sm text-[11px] sm:text-label-sm font-semibold border whitespace-nowrap shrink-0 max-w-full ';
  if (status === 'accepted') return `${base}bg-primary/10 text-primary border-primary/20`;
  if (status === 'completed') return `${base}bg-tertiary-container text-on-tertiary-container border-transparent`;
  if (status === 'cancelled' || status === 'rejected') return `${base}bg-error-container text-on-error-container border-transparent`;
  return `${base}bg-secondary-container text-on-secondary-container border-transparent`;
}

export function publicationBadgeClass(request) {
  if (isOpen(request) && request.moderation_status === 'pending') return statusBadgeClass('pending');
  if (request.moderation_status === 'rejected') return statusBadgeClass('rejected');
  if (isOpen(request) && request.moderation_status === 'approved' && request.status === 'pending') return statusBadgeClass('accepted');
  return statusBadgeClass(request.status);
}

export function serviceIcon(name) {
  const value = (name || '').toLowerCase();
  const match = [['plomb', 'plumbing'], ['électr', 'electric_bolt'], ['electr', 'electric_bolt'], ['clim', 'ac_unit'], ['froid', 'ac_unit'], ['peint', 'format_paint'], ['menuis', 'carpenter'], ['maçon', 'foundation'], ['macon', 'foundation'], ['carrel', 'grid_on']]
    .find(([needle]) => value.includes(needle));
  return match ? match[1] : 'handyman';
}

export const artisanName = (request) => request.artisan_profile?.display_name || (isOpen(request) ? 'Publication ouverte' : 'Artisan');

export function phoneDigits(phone) {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  return digits.startsWith('229') ? digits : `229${digits}`;
}

export function average(reviews) {
  if (!reviews.length) return '—';
  return (reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length).toFixed(1);
}

export const PREFS_KEY = 'pa_client_prefs';

export function readPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY)) ?? {};
  } catch {
    return {};
  }
}

/** Vue d'une page client : « vm » reçoit en plus les libellés communs. */
export function clientView(element, template, vm, { signal, navigate, ...options }) {
  Object.assign(vm, {
    statusBadgeClass,
    publicationBadgeClass,
    serviceIcon,
    auth: {
      user: () => session.user(),
      logout: async () => {
        await auth.logout();
        navigate('/login');
      },
    },
  });
  return createView(element, template, vm, { signal, ...options });
}
