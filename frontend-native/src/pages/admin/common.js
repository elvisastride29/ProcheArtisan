// Libellés et outils de l'administration (repris d'admin-ui.ts).
import { errorMessage } from '../../api/errors.js';
import { auth } from '../../auth/auth.js';
import { session } from '../../auth/session.js';
import { createView } from '../../utils/component.js';

const label = (map) => (status) => map[status] ?? status;

export const requestStatusLabel = label({ pending: 'En attente', accepted: 'Acceptée', rejected: 'Refusée', completed: 'Terminée', cancelled: 'Annulée' });
export const verificationLabel = label({ pending: 'En attente', verified: 'Vérifié', rejected: 'Refusé', suspended: 'Suspendu' });
export const accountStatusLabel = (status) => (status === 'suspended' ? 'Suspendu' : 'Actif');
export const moderationLabel = label({ published: 'Publié', hidden: 'Masqué', pending: 'En attente' });
export const requestModerationLabel = (status) =>
  ({ pending: 'En attente de validation', approved: 'Validée', rejected: 'Rejetée' })[status || ''] ?? (status || '—');
export const subscriptionLabel = label({ active: 'Actif', pending: 'En attente', expired: 'Expiré', cancelled: 'Annulé' });

export function initials(first, last, fallback = '?') {
  return `${(first || '').trim().charAt(0)}${(last || '').trim().charAt(0)}`.toUpperCase() || fallback;
}

export function matchesQuery(parts, q) {
  const needle = q.trim().toLowerCase();
  return !needle || parts.filter((part) => part !== null && part !== undefined && part !== '').join(' ').toLowerCase().includes(needle);
}

export const uniqueSorted = (values) => [...new Set(values.map((v) => (v || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));

export function downloadCsv(filename, headers, rows) {
  const escape = (value) => {
    const text = value == null ? '' : String(value);
    return /[;"\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const csv = [headers.map(escape).join(';'), ...rows.map((row) => row.map(escape).join(';'))].join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function csvStamp(prefix) {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${prefix}-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.csv`;
}

export class AdminPager {
  page = 1;
  perPage = 10;
  resetPage() { this.page = 1; }
  setPerPage(value) { this.perPage = Number(value) || 10; this.page = 1; }
  slice(items) { const start = (this.page - 1) * this.perPage; return items.slice(start, start + this.perPage); }
  totalPages(total) { return Math.max(1, Math.ceil((total || 0) / this.perPage)); }
  from(total) { return total ? (this.page - 1) * this.perPage + 1 : 0; }
  to(total) { return Math.min(total, this.page * this.perPage); }
  pages(total) {
    const max = this.totalPages(total);
    const end = Math.min(max, Math.max(1, this.page - 2) + 4);
    const from = Math.max(1, end - 4);
    return Array.from({ length: end - from + 1 }, (_, i) => from + i);
  }
  prev() { this.page = Math.max(1, this.page - 1); }
  next(total) { this.page = Math.min(this.totalPages(total), this.page + 1); }
  go(n) { this.page = n; }
}

/** Filtres d'une liste : « defaults » sont les valeurs rétablies par resetFilters(). */
export function filterable(vm, defaults) {
  Object.assign(vm, defaults, {
    pager: new AdminPager(),
    onFilterChange: () => vm.pager.resetPage(),
    resetFilters() {
      Object.assign(vm, defaults);
      vm.pager.resetPage();
    },
  });
}

/**
 * Vue d'une page admin. « load(requête, appliquer) » remplit vm puis met la vue à jour ;
 * « run(action) » exécute une écriture et affiche son erreur dans vm.error.
 */
export function adminView(element, template, vm, { signal, navigate, ...options }) {
  vm.auth = {
    user: () => session.user(),
    logout: async () => {
      await auth.logout();
      navigate('/login');
    },
  };
  const view = createView(element, template, vm, { signal, ...options });

  view.load = async (request, apply, fail) => {
    try {
      const response = await request;
      if (signal.aborted) return;
      apply(response);
    } catch (error) {
      if (signal.aborted) return;
      fail?.(errorMessage(error));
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

  /** Message affiché 4 s par le gabarit (catégories et services). */
  let timer;
  signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
  view.toast = (message) => {
    Object.assign(vm, { toastMessage: message, toastVisible: true });
    clearTimeout(timer);
    timer = setTimeout(() => {
      vm.toastVisible = false;
      view.update();
    }, 4000);
  };
  return view;
}
