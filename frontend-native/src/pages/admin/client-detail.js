import { adminApi } from '../../api/admin.js';
import { accountStatusLabel, adminView, initials, requestStatusLabel } from './common.js';
import template from './views/client-detail.js';

export default function clientDetailPage(element, { params, signal, navigate }) {
  const vm = { item: null, requestsCount: 0, reviewsCount: 0, requests: [], reviews: [], error: '', tab: 'overview' };
  const view = adminView(element, template, vm, { signal, navigate });
  const countStatus = (status) => vm.requests.filter((r) => r.status === status).length;
  const shareStatus = (status) => (vm.requests.length ? Math.round((countStatus(status) / vm.requests.length) * 1000) / 10 : 0);

  Object.assign(vm, {
    countStatus,
    shareStatus,
    initialsOf: () => (vm.item ? initials(vm.item.first_name, vm.item.last_name) : '—'),
    statusLabel: () => (vm.item ? accountStatusLabel(vm.item.account_status) : ''),
    requestLabel: requestStatusLabel,
    fullName: () => (vm.item ? `${vm.item.first_name} ${vm.item.last_name}` : ''),
    avgRating: () => (vm.reviews.length ? (vm.reviews.reduce((sum, r) => sum + r.rating, 0) / vm.reviews.length).toFixed(1) : '—'),
    completionPct: () => shareStatus('completed'),
    toggleAccount() {
      if (!vm.item) return;
      const account_status = vm.item.account_status === 'active' ? 'suspended' : 'active';
      view.run(async () => {
        vm.item = (await adminApi.updateClient(vm.item.id, { account_status })).client;
        vm.error = '';
      });
    },
  });
  view.update();
  view.load(adminApi.client(Number(params.id), { signal }), (res) => {
    Object.assign(vm, {
      item: res.client,
      requestsCount: res.requests_count,
      reviewsCount: res.reviews_count ?? res.reviews?.length ?? 0,
      requests: res.requests ?? [],
      reviews: res.reviews ?? [],
    });
  }, (message) => { vm.error = message; });
}
