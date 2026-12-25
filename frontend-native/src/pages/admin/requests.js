import { adminApi } from '../../api/admin.js';
import { adminView, csvStamp, downloadCsv, filterable, matchesQuery, requestModerationLabel, requestStatusLabel, uniqueSorted } from './common.js';
import template from './views/requests.js';

const BADGES = {
  pending: 'bg-amber-100 text-amber-900',
  accepted: 'bg-primary/10 text-primary',
  completed: 'bg-secondary-container text-on-secondary-container',
  rejected: 'bg-surface-container-high text-on-surface',
  cancelled: 'bg-error-container text-on-error-container',
};

export default function requestsPage(element, { signal, navigate }) {
  const vm = {
    all: [],
    // Liste filtrée et triée (accesseur « requests » côté Angular).
    get requests() {
      const list = vm.all.filter((r) => matchesQuery([r.id, r.title, r.client_name_snapshot, r.artisan_profile?.display_name, r.service?.name, r.city], vm.q)
        && (!vm.filter || r.status === vm.filter)
        && (!vm.moderationFilter || r.moderation_status === vm.moderationFilter)
        && (!vm.cityFilter || r.city === vm.cityFilter)
        && (!vm.serviceFilter || r.service?.name === vm.serviceFilter)
        && (!vm.periodFilter || vm.inPeriod(r.created_at, vm.periodFilter)));
      const orders = {
        oldest: (a, b) => a.created_at.localeCompare(b.created_at),
        preferred: (a, b) => (a.preferred_date || '9999').localeCompare(b.preferred_date || '9999'),
      };
      return list.sort(orders[vm.sort] ?? ((a, b) => b.created_at.localeCompare(a.created_at)));
    },
  };
  filterable(vm, { q: '', filter: '', moderationFilter: '', cityFilter: '', serviceFilter: '', sort: 'recent', periodFilter: '' });
  const view = adminView(element, template, vm, { signal, navigate });

  Object.assign(vm, {
    inPeriod(iso, period) {
      const date = new Date(iso).getTime();
      if (Number.isNaN(date)) return false;
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      if (period === 'today') return date >= start.getTime();
      if (period === '7d') return date >= Date.now() - 7 * 24 * 60 * 60 * 1000;
      if (period === '30d') return date >= Date.now() - 30 * 24 * 60 * 60 * 1000;
      if (period === 'month') return date >= start.setDate(1);
      return true;
    },
    cityOptions: () => uniqueSorted(vm.all.map((r) => r.city)),
    serviceOptions: () => uniqueSorted(vm.all.map((r) => r.service?.name)),
    paged: () => vm.pager.slice(vm.requests),
    count: (status) => vm.all.filter((r) => r.status === status).length,
    moderationCount: (status) => vm.all.filter((r) => r.moderation_status === status).length,
    label: requestStatusLabel,
    moderationLabel: requestModerationLabel,
    badgeClass: (status) => BADGES[status] ?? 'bg-surface-container text-on-surface',
    reload: () => view.load(adminApi.requests({ signal }), (res) => { vm.all = res.requests; }),
    exportCsv() {
      downloadCsv(
        csvStamp('demandes'),
        ['id', 'titre', 'statut', 'moderation', 'client', 'artisan', 'service', 'ville', 'cree_le'],
        vm.requests.map((r) => [r.id, r.title, requestStatusLabel(r.status), requestModerationLabel(r.moderation_status), r.client_name_snapshot, r.artisan_profile?.display_name, r.service?.name, r.city, r.created_at]),
      );
    },
  });
  view.update();
  vm.reload();
}
