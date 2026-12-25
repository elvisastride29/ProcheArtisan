import { adminApi } from '../../api/admin.js';
import { adminView, csvStamp, downloadCsv, filterable, matchesQuery, moderationLabel } from './common.js';
import template from './views/reviews.js';

export default function reviewsPage(element, { signal, navigate }) {
  const vm = {
    items: [],
    error: '',
    get visible() {
      const list = vm.items.filter((r) => matchesQuery([r.author_name, r.comment, r.service_request?.title, r.service_request?.artisan_profile?.display_name], vm.q)
        && (!vm.filter || r.moderation_status === vm.filter)
        && (vm.ratingFilter === '' || (vm.ratingFilter === 'low' ? r.rating <= 2 : r.rating === Number(vm.ratingFilter))));
      const orders = {
        oldest: (a, b) => a.created_at.localeCompare(b.created_at),
        rating_asc: (a, b) => a.rating - b.rating,
        rating_desc: (a, b) => b.rating - a.rating,
      };
      return list.sort(orders[vm.sort] ?? ((a, b) => b.created_at.localeCompare(a.created_at)));
    },
  };
  filterable(vm, { q: '', filter: '', ratingFilter: '', sort: 'recent' });
  const view = adminView(element, template, vm, { signal, navigate });
  const reload = () => view.load(adminApi.reviews('', { signal }), (res) => { vm.items = res.reviews; });
  const count = (status) => vm.items.filter((r) => r.moderation_status === status).length;
  const moderate = (request) => view.run(async () => {
    await request();
    reload();
  });

  Object.assign(vm, {
    reload,
    paged: () => vm.pager.slice(vm.visible),
    hiddenCount: () => count('hidden'),
    publishedCount: () => count('published'),
    averageRating: () => (vm.items.length ? (vm.items.reduce((sum, r) => sum + r.rating, 0) / vm.items.length).toFixed(2) : '—'),
    label: moderationLabel,
    hide: (item) => moderate(() => adminApi.hideReview(item.id)),
    publish: (item) => moderate(() => adminApi.publishReview(item.id)),
    exportCsv() {
      downloadCsv(
        csvStamp('avis'),
        ['id', 'note', 'commentaire', 'statut', 'auteur', 'artisan', 'demande'],
        vm.visible.map((r) => [r.id, r.rating, r.comment, moderationLabel(r.moderation_status), r.author_name, r.service_request?.artisan_profile?.display_name, r.service_request?.title]),
      );
    },
  });
  view.update();
  reload();
}
