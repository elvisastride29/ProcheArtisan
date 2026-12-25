import { adminApi } from '../../api/admin.js';
import { adminView, csvStamp, downloadCsv, filterable, initials, matchesQuery, subscriptionLabel, uniqueSorted } from './common.js';
import template from './views/subscriptions.js';

const DAY = 24 * 60 * 60 * 1000;

export default function subscriptionsPage(element, { signal, navigate }) {
  const artisanName = (item) => (item.artisan ? `${item.artisan.first_name} ${item.artisan.last_name}` : 'Artisan');
  const isExpiringSoon = (item) => {
    if (item.status !== 'active' || !item.ends_at) return false;
    const ends = new Date(item.ends_at).getTime();
    return ends >= Date.now() && ends <= Date.now() + 15 * DAY;
  };
  const vm = {
    items: [],
    error: '',
    get visible() {
      const dates = {
        '7d': (s) => vm.startedWithinDays(s, 7),
        '30d': (s) => vm.startedWithinDays(s, 30),
        soon: isExpiringSoon,
        month: (s) => vm.expiresThisMonth(s),
        expired: (s) => s.status === 'expired',
      };
      const list = vm.items.filter((s) => matchesQuery([artisanName(s), s.artisan?.email, s.plan?.name, s.status], vm.q)
        && (!vm.filter || (vm.filter === 'expiring' ? isExpiringSoon(s) : s.status === vm.filter))
        && (!vm.planFilter || s.plan?.name === vm.planFilter)
        && (dates[vm.dateFilter]?.(s) ?? true));
      const orders = {
        name: (a, b) => artisanName(a).localeCompare(artisanName(b), 'fr'),
        recent: (a, b) => (b.starts_at || '').localeCompare(a.starts_at || ''),
      };
      return list.sort(orders[vm.sort] ?? ((a, b) => (a.ends_at || '').localeCompare(b.ends_at || '')));
    },
  };
  filterable(vm, { q: '', filter: '', planFilter: '', dateFilter: '', sort: 'ends' });
  const view = adminView(element, template, vm, { signal, navigate });
  const reload = () => view.load(adminApi.subscriptions({ signal }), (res) => { vm.items = res.subscriptions; });

  Object.assign(vm, {
    reload,
    artisanName,
    isExpiringSoon,
    startedWithinDays(item, days) {
      const start = item.starts_at ? new Date(item.starts_at).getTime() : NaN;
      return !Number.isNaN(start) && start >= Date.now() - days * DAY;
    },
    expiresThisMonth(item) {
      if (!item.ends_at) return false;
      const ends = new Date(item.ends_at);
      const now = new Date();
      return ends.getFullYear() === now.getFullYear() && ends.getMonth() === now.getMonth();
    },
    planOptions: () => uniqueSorted(vm.items.map((s) => s.plan?.name)),
    paged: () => vm.pager.slice(vm.visible),
    count: (status) => vm.items.filter((s) => s.status === status).length,
    expiringSoonCount: () => vm.items.filter(isExpiringSoon).length,
    revenueTotal: () => vm.items.filter((s) => s.status === 'active').reduce((sum, s) => sum + Number(s.plan?.price_amount || 0), 0),
    label: subscriptionLabel,
    initialsOf: (item) => initials(item.artisan?.first_name, item.artisan?.last_name),
    activate: (item) => view.run(async () => {
      await adminApi.activateSubscription(item.id);
      reload();
    }),
    exportCsv() {
      downloadCsv(
        csvStamp('abonnements'),
        ['id', 'artisan', 'email', 'plan', 'statut', 'debut', 'fin'],
        vm.visible.map((s) => [s.id, artisanName(s), s.artisan?.email, s.plan?.name, subscriptionLabel(s.status), s.starts_at, s.ends_at]),
      );
    },
  });
  view.update();
  reload();
}
