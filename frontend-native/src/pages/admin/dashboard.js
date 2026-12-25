import { adminApi } from '../../api/admin.js';
import { adminView, csvStamp, downloadCsv, requestStatusLabel } from './common.js';
import template from './views/dashboard.js';

export default function dashboardPage(element, { signal, navigate }) {
  const vm = { stats: null, pending: [], flaggedReviews: [], recentRequests: [] };
  const view = adminView(element, template, vm, { signal, navigate });
  const pct = (part, total) => (total ? Math.round((part / total) * 1000) / 10 : 0);

  Object.assign(vm, {
    pct,
    statusLabel: requestStatusLabel,
    inProgress: () => (vm.stats ? vm.stats.requests_pending + vm.stats.requests_accepted : 0),
    urgentCount: () => (vm.stats ? vm.stats.artisans_pending + vm.stats.reviews_hidden + vm.stats.subscriptions_pending : 0),
    share: (part) => pct(part, vm.stats?.requests_total || 0),
    artisanShare: (part) => pct(part, vm.stats?.artisans_total || 0),
    completionPct: () => pct(vm.stats?.requests_completed || 0, vm.stats?.requests_total || 0),
    syncedAt: () => new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(new Date()),
    exportCsv() {
      if (vm.stats) downloadCsv(csvStamp('tableau-de-bord'), ['indicateur', 'valeur'], Object.entries(vm.stats));
    },
  });
  view.update();
  view.load(adminApi.stats({ signal }), (res) => { vm.stats = res.stats; });
  view.load(adminApi.pendingArtisans({ signal }), (res) => { vm.pending = res.artisans.slice(0, 5); });
  view.load(adminApi.reviews('hidden', { signal }), (res) => { vm.flaggedReviews = res.reviews.slice(0, 5); });
  view.load(adminApi.requests({ signal }), (res) => { vm.recentRequests = res.requests.slice(0, 6); });
}
