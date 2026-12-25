// Libellés et outils de l'espace artisan (repris d'artisan-ui.ts).
import { errorMessage } from '../../api/errors.js';
import { auth } from '../../auth/auth.js';
import { session } from '../../auth/session.js';
import { createView } from '../../utils/component.js';

export { statusLabel } from '../client/common.js';

export function statusBadgeClass(status) {
  const base = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ';
  if (status === 'accepted') return `${base}bg-emerald-50 text-brand-800 border-emerald-200`;
  if (status === 'completed') return `${base}bg-indigo-50 text-indigo-800 border-indigo-200`;
  if (status === 'cancelled' || status === 'rejected') return `${base}bg-rose-50 text-rose-800 border-rose-200`;
  return `${base}bg-amber-50 text-amber-800 border-amber-200`;
}

export function initials(name) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join('') || '—';
}

export const formatFcfa = (amount, currency = 'FCFA') => `${Math.round(Number(amount ?? 0)).toLocaleString('fr-FR')} ${currency}`;
export const quotaLabel = (used, max) => (max == null ? `${used} · illimité` : `${used} / ${max}`);
export const quotaPercent = (used, max) => (max == null || max <= 0 ? 100 : Math.min(100, Math.round((used / max) * 100)));
export const quotaReached = (used, max) => max != null && used >= max;

export function completeness(profile) {
  if (!profile) return 20;
  const checks = [
    profile.display_name, profile.category, profile.description, profile.photo_url, profile.cip_photo_url, profile.contact_phone,
    profile.years_of_experience, profile.specialties?.length, profile.completeness?.has_active_service, profile.completeness?.has_primary_location,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

export const mainLocation = (profile) => profile?.locations?.find((location) => location.is_primary) ?? profile?.locations?.[0];

export const pageCount = (items, size) => Math.max(1, Math.ceil(items.length / size));
export const range = (count) => Array.from({ length: count }, (_, i) => i + 1);

/**
 * Vue d'une page artisan. « load(requête, appliquer) » remplit vm puis met la vue à jour ;
 * « run(action) » exécute une écriture et affiche son erreur dans vm.error.
 */
export function artisanView(element, template, vm, { signal, navigate, ...options }) {
  Object.assign(vm, {
    statusBadgeClass,
    auth: {
      user: () => session.user(),
      logout: async () => {
        await auth.logout();
        navigate('/login');
      },
    },
  });
  const view = createView(element, template, vm, { signal, ...options });

  view.load = async (request, apply, fail) => {
    try {
      const response = await request;
      if (signal.aborted) return;
      apply(response);
    } catch (error) {
      if (signal.aborted) return;
      fail?.(error);
    }
    view.update();
  };

  view.run = async (action) => {
    try {
      await action();
    } catch (error) {
      vm.error = errorMessage(error);
    }
    view.update();
  };
  return view;
}

/** Message temporaire affiché par le gabarit (vm.toast). */
export function toaster(vm, view, signal) {
  let timer;
  signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
  return (message) => {
    vm.toast = message;
    clearTimeout(timer);
    timer = setTimeout(() => {
      vm.toast = '';
      view.update();
    }, 4000);
  };
}

/** Aperçu d'un fichier choisi ; les URL temporaires sont libérées en quittant la page. */
export function previewer(signal) {
  const urls = [];
  signal.addEventListener('abort', () => urls.forEach((url) => URL.revokeObjectURL(url)), { once: true });
  return (file) => {
    const url = URL.createObjectURL(file);
    urls.push(url);
    return url;
  };
}
