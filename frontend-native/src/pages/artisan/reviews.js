import { artisanApi } from '../../api/artisan.js';
import { artisanView, initials, pageCount, range } from './common.js';
import template from './views/reviews.js';

export default function reviewsPage(element, { signal, navigate }) {
  const vm = { reviews: [], q: '', rating: null, sort: 'recent', page: 1, pageSize: 6 };
  const view = artisanView(element, template, vm, { signal, navigate });
  const time = (review) => new Date(review.created_at).getTime();
  const sorters = { oldest: (a, b) => time(a) - time(b), highest: (a, b) => b.rating - a.rating, lowest: (a, b) => a.rating - b.rating, recent: (a, b) => time(b) - time(a) };

  const filtered = () => {
    const needle = vm.q.trim().toLowerCase();
    return vm.reviews
      .filter((r) => (!vm.rating || r.rating === vm.rating) && (!needle || [r.author_name, r.comment, r.service_request?.title].filter(Boolean).join(' ').toLowerCase().includes(needle)))
      .sort(sorters[vm.sort] ?? sorters.recent);
  };
  const lastPage = () => pageCount(filtered(), vm.pageSize);
  const mean = () => (vm.reviews.length ? vm.reviews.reduce((sum, r) => sum + r.rating, 0) / vm.reviews.length : 0);
  const countRating = (n) => vm.reviews.filter((r) => r.rating === n).length;

  Object.defineProperties(vm, {
    filtered: { get: filtered },
    pageItems: { get: () => filtered().slice((vm.page - 1) * vm.pageSize, vm.page * vm.pageSize) },
  });
  Object.assign(vm, {
    lastPage,
    countRating,
    initialsOf: initials,
    pages: () => range(lastPage()),
    goPage(page) {
      vm.page = Math.min(lastPage(), Math.max(1, page));
    },
    setRating(value) {
      vm.rating = value;
      vm.page = 1;
    },
    resetFilters() {
      Object.assign(vm, { q: '', rating: null, sort: 'recent', page: 1 });
    },
    average: () => (vm.reviews.length ? mean().toFixed(1).replace('.', ',') : '—'),
    scorePct: () => Math.round((mean() / 5) * 100),
    pctRating: (n) => (vm.reviews.length ? Math.round((countRating(n) / vm.reviews.length) * 100) : 0),
    stars: () => [1, 2, 3, 4, 5],
  });
  view.update();
  view.load(artisanApi.reviews({ signal }), (res) => { vm.reviews = res.reviews; });
}
