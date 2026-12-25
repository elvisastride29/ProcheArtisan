import { clientApi } from '../../api/client-space.js';
import { average, clientView } from './common.js';
import template from './views/reviews.js';

export default function reviewsPage(element, { signal, navigate }) {
  const vm = { reviews: [], pending: [], q: '', ratingFilter: 0, loaded: false, error: '' };
  const view = clientView(element, template, vm, { signal, navigate });
  const artisanName = (review) => review.service_request?.artisan_profile?.display_name || 'Artisan';

  async function reload() {
    vm.loaded = false;
    vm.error = '';
    view.update();
    clientApi.requests({ signal }).then((res) => {
      vm.pending = (res.requests ?? []).filter((request) => request.can_leave_review);
      view.update();
    }).catch(() => {});
    try {
      vm.reviews = (await clientApi.reviews({ signal })).reviews ?? [];
    } catch (error) {
      if (error.kind === 'abort') return;
      vm.error = 'Impossible de charger vos avis.';
    }
    vm.loaded = true;
    view.update();
  }

  Object.assign(vm, {
    reload,
    artisanName,
    average: () => average(vm.reviews),
    countFor: (rating) => vm.reviews.filter((review) => Number(review.rating) === rating).length,
    filtered() {
      const needle = vm.q.trim().toLowerCase();
      return vm.reviews.filter((review) => {
        if (vm.ratingFilter && Number(review.rating) !== vm.ratingFilter) return false;
        return !needle || [review.comment, review.service_request?.title, review.service_request?.artisan_profile?.display_name].filter(Boolean).join(' ').toLowerCase().includes(needle);
      });
    },
    reset() {
      vm.q = '';
      vm.ratingFilter = 0;
    },
  });
  reload();
}
