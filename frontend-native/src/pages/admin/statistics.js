import { adminApi } from '../../api/admin.js';
import { adminView, csvStamp, downloadCsv } from './common.js';
import template from './views/statistics.js';

export default function statisticsPage(element, { signal, navigate }) {
  const vm = { stats: null, artisans: [] };
  const view = adminView(element, template, vm, { signal, navigate });
  const pct = (part, total) => (total ? Math.round((part / total) * 1000) / 10 : 0);
  const breakdown = (nameOf, limit) => {
    const counts = new Map();
    for (const artisan of vm.artisans) counts.set(nameOf(artisan), (counts.get(nameOf(artisan)) || 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
  };

  Object.assign(vm, {
    pct,
    usersTotal: () => (vm.stats ? vm.stats.artisans_total + vm.stats.clients_total : 0),
    completionPct: () => pct(vm.stats?.requests_completed || 0, vm.stats?.requests_total || 0),
    topArtisans: () => [...vm.artisans].sort((a, b) => Number(b.rating_average) - Number(a.rating_average) || b.reviews_count - a.reviews_count).slice(0, 8),
    cityBreakdown: () => breakdown((a) => (a.locations?.find((l) => l.is_primary) ?? a.locations?.[0])?.city || 'Non renseignée', 8).map(([city, count]) => ({ city, count })),
    categoryBreakdown: () => breakdown((a) => a.category?.name || 'Sans catégorie', 6).map(([name, count]) => ({ name, count })),
    cityShare: (count) => pct(count, vm.artisans.length),
    categoryShare: (count) => pct(count, vm.artisans.length),
    artisanInitial: (a) => (a.display_name || '?').charAt(0).toUpperCase(),
    exportCsv() {
      if (vm.stats) downloadCsv(csvStamp('statistiques'), ['indicateur', 'valeur'], Object.entries(vm.stats));
    },
  });
  view.update();
  view.load(adminApi.stats({ signal }), (res) => { vm.stats = res.stats; });
  view.load(adminApi.artisans('', { signal }), (res) => { vm.artisans = res.artisans; });
}
