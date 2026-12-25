import { artisanApi } from '../../api/artisan.js';
import { errorMessage } from '../../api/errors.js';
import { artisanView, initials, pageCount, range, statusLabel } from './common.js';
import template from './views/requests.js';

export function filterArtisanRequests(requests, { filter, serviceId, period, q, sort }, now = new Date()) {
  const needle = q.trim().toLowerCase();
  const time = (request) => new Date(request.created_at).getTime();
  return requests
    .filter((r) => {
      if (filter && r.status !== filter) return false;
      if (serviceId && Number(r.service?.id) !== Number(serviceId)) return false;
      const created = new Date(r.created_at);
      if (period === 'ce-mois' && (created.getMonth() !== now.getMonth() || created.getFullYear() !== now.getFullYear())) return false;
      if (period !== 'tous' && period !== 'all' && period !== 'ce-mois' && now - created > 30 * 86_400_000) return false;
      return !needle || [r.title, r.description, r.service?.name, r.client_name_snapshot, r.city, `DEM-${r.id}`, `DEMO-${r.id}`].filter(Boolean).join(' ').toLowerCase().includes(needle);
    })
    .sort((a, b) => (sort === 'oldest' ? time(a) - time(b) : time(b) - time(a)));
}

const defaults = () => ({ filter: '', q: '', period: 'tous', sort: 'recent', serviceId: null, page: 1 });

export default function requestsPage(element, { signal, navigate }) {
  const vm = { all: [], ...defaults(), pageSize: 10, loaded: false, error: '', busyId: null };
  const view = artisanView(element, template, vm, { signal, navigate });
  const filtered = () => filterArtisanRequests(vm.all, vm);
  const lastPage = () => pageCount(filtered(), vm.pageSize);

  function reload() {
    view.load(
      artisanApi.requests({ signal }),
      (res) => {
        vm.all = Array.isArray(res.requests) ? res.requests : [];
        vm.loaded = true;
      },
      (error) => {
        vm.error = errorMessage(error);
        vm.loaded = true;
      },
    );
  }

  async function decide(item, event, action) {
    event.stopPropagation();
    vm.busyId = item.id;
    view.update();
    await view.run(async () => {
      await action(item.id);
      reload();
    });
    vm.busyId = null;
    view.update();
  }

  Object.defineProperty(vm, 'filtered', { get: filtered });
  Object.assign(vm, {
    statusLabel,
    initialsOf: initials,
    lastPage,
    paged: () => filtered().slice((vm.page - 1) * vm.pageSize, vm.page * vm.pageSize),
    pages: () => range(lastPage()),
    goPage(page) {
      vm.page = Math.min(lastPage(), Math.max(1, page));
    },
    onFilterChange() {
      vm.page = 1;
    },
    setFilter(value) {
      vm.filter = value;
      vm.page = 1;
    },
    tabClass: (value) => (vm.filter === value
      ? 'px-sm py-1.5 rounded-md bg-surface-container-lowest font-semibold text-on-surface shadow-sm whitespace-nowrap cursor-pointer'
      : 'px-sm py-1.5 rounded-md text-on-surface-variant hover:text-on-surface whitespace-nowrap transition-colors cursor-pointer'),
    serviceOptions: () => [...new Map(vm.all.filter((r) => r.service?.id).map((r) => [r.service.id, { id: r.service.id, name: r.service.name }])).values()],
    resetFilters() {
      Object.assign(vm, defaults());
    },
    count: (status) => vm.all.filter((r) => r.status === status).length,
    open: (item) => navigate(`/artisan/requests/${item.id}`),
    accept: (item, event) => decide(item, event, artisanApi.acceptRequest),
    reject: (item, event) => decide(item, event, artisanApi.rejectRequest),
  });
  view.update();
  reload();
}
