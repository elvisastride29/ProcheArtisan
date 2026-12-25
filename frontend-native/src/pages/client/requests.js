import { clientApi } from '../../api/client-space.js';
import { formatDate } from '../../utils/format.js';
import { artisanName, clientView, publicationLabel } from './common.js';
import template from './views/requests.js';

const PAGE_SIZE = 8;
const AGE_DAYS = { week: 7, month: 30, quarter: 90 };

export function filterRequests(requests, { filter, period, q }, now = Date.now()) {
  const needle = q.trim().toLowerCase();
  return requests.filter((r) => {
    if (filter !== 'all' && filter && r.status !== filter) return false;
    const age = now - new Date(r.created_at).getTime();
    if (AGE_DAYS[period] && age > AGE_DAYS[period] * 86_400_000) return false;
    return !needle || [r.title, r.description, r.service?.name, r.artisan_profile?.display_name, r.city, `DEM-${r.id}`].filter(Boolean).join(' ').toLowerCase().includes(needle);
  });
}

export default function requestsPage(element, { signal, navigate }) {
  const vm = { all: [], filter: 'all', period: 'all', q: '', loaded: false, error: '', cancelling: null, busy: false, toast: '', page: 1 };
  const view = clientView(element, template, vm, { signal, navigate });
  let toastTimer;

  function showToast(message) {
    vm.toast = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      vm.toast = '';
      view.update();
    }, 3200);
  }

  async function reload() {
    vm.loaded = false;
    vm.error = '';
    view.update();
    try {
      vm.all = (await clientApi.requests({ signal })).requests ?? [];
    } catch (error) {
      if (error.kind === 'abort') return;
      vm.error = 'Impossible de charger vos demandes.';
    }
    vm.loaded = true;
    view.update();
  }

  const filtered = () => filterRequests(vm.all, vm);
  const lastPage = () => Math.max(1, Math.ceil(filtered().length / PAGE_SIZE));

  Object.defineProperties(vm, {
    filtered: { get: filtered },
    requests: { get: () => filtered().slice((vm.page - 1) * PAGE_SIZE, vm.page * PAGE_SIZE) },
  });
  Object.assign(vm, {
    reload,
    lastPage,
    artisanName,
    publicationLabel,
    pages: () => Array.from({ length: lastPage() }, (_, i) => i + 1),
    goPage(page) {
      vm.page = Math.min(lastPage(), Math.max(1, page));
    },
    onFilterChange() {
      vm.page = 1;
    },
    setFilter(status) {
      vm.filter = status;
      vm.page = 1;
    },
    resetFilters() {
      Object.assign(vm, { filter: 'all', period: 'all', q: '', page: 1 });
    },
    count: (status) => vm.all.filter((r) => r.status === status).length,
    statusDotClass(status) {
      const color = { accepted: 'bg-brand-500', completed: 'bg-indigo-500', rejected: 'bg-rose-500', cancelled: 'bg-rose-500' }[status];
      return `w-1.5 h-1.5 rounded-full ${color ?? 'bg-amber-500 animate-pulse'}`;
    },
    tagClass(status) {
      const active = vm.filter === status;
      const base = 'px-2.5 py-1 rounded-full font-semibold transition-all';
      if (status === 'all') return active ? `${base} bg-slate-900 text-white` : `${base} bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200`;
      const palettes = {
        pending: ['bg-amber-600 text-white', 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/70'],
        accepted: ['bg-brand-600 text-white', 'bg-emerald-50 hover:bg-emerald-100 text-brand-800 border border-emerald-200/70'],
        completed: ['bg-indigo-600 text-white', 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200/70'],
        rejected: ['bg-rose-600 text-white', 'bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200/70'],
      };
      return `${base} ${(palettes[status] ?? palettes.pending)[active ? 0 : 1]}`;
    },
    artisanInitial: (r) => artisanName(r).charAt(0).toUpperCase(),
    isVerified: (r) => r.artisan_profile?.verification_status === 'verified',
    canCancel: (r) => r.status === 'pending' || r.status === 'accepted',
    formatDate: (value) => formatDate(value),
    openDetail: (r) => navigate(`/client/requests/${r.id}`),
    openCancel(r, event) {
      event.stopPropagation();
      event.preventDefault();
      vm.cancelling = r;
    },
    closeCancel() {
      if (!vm.busy) vm.cancelling = null;
    },
    async confirmCancel() {
      if (!vm.cancelling || vm.busy) return;
      vm.busy = true;
      const { id } = vm.cancelling;
      try {
        const { request } = await clientApi.cancelRequest(id);
        vm.all = vm.all.map((item) => (item.id === id ? request : item));
        vm.cancelling = null;
        showToast('Votre demande a été annulée.');
      } catch {
        showToast('Impossible d’annuler cette demande.');
      }
      vm.busy = false;
      view.update();
    },
  });

  signal.addEventListener('abort', () => clearTimeout(toastTimer), { once: true });
  reload();
}
