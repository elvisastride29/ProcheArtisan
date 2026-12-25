import { errorMessage } from '../../api/errors.js';
import { publicApi } from '../../api/public.js';
import { queryString } from '../../utils/component.js';
import { clientView, readPrefs } from './common.js';
import template from './views/search.js';

const ZONES = ['Cotonou', 'Abomey-Calavi', 'Porto-Novo', 'Ouidah', 'Sèmè-Podji'];
const zoneOf = (city) => (!city ? '' : ZONES.includes(city) ? city : 'autre');

export default function searchPage(element, { query, signal, navigate }) {
  const vm = { q: '', city: '', categoryId: '', minRating: '', zoneKey: '', sort: 'featured', onlineOnly: false, customCity: false, page: 1, lastPage: 1, artisans: [], categories: [], total: 0, loaded: false, error: '' };
  const view = clientView(element, template, vm, { signal, navigate });
  let params = query;
  let pending = null;

  const go = (next) => navigate(`/client/search${queryString(next)}`);
  const filters = () => ({
    q: vm.q, city: vm.city, category_id: vm.categoryId, min_rating: vm.minRating,
    sort: vm.sort !== 'featured' ? vm.sort : null, online: vm.onlineOnly ? '1' : null,
  });
  const apply = () => go(filters());

  async function fetchResults() {
    // La réponse d'une recherche dépassée ne doit pas écraser la suivante.
    pending?.abort();
    const request = new AbortController();
    pending = request;
    vm.error = '';
    vm.loaded = false;
    view.update();
    try {
      const res = await publicApi.artisans(
        { q: vm.q, city: vm.city, category_id: vm.categoryId, min_rating: vm.minRating, sort: vm.sort, online: vm.onlineOnly ? 1 : undefined, per_page: 12, page: vm.page },
        { signal: request.signal },
      );
      vm.artisans = res.artisans ?? [];
      vm.total = res.meta?.total ?? vm.artisans.length;
      vm.lastPage = res.meta?.last_page ?? 1;
      vm.page = res.meta?.current_page ?? vm.page;
    } catch (error) {
      if (error.kind === 'abort') return;
      vm.error = errorMessage(error, 'Recherche impossible.');
    }
    vm.loaded = true;
    view.update();
  }

  function read(next) {
    params = next;
    const prefs = readPrefs();
    Object.assign(vm, {
      q: params.get('q') ?? '',
      city: params.get('city') ?? (prefs.location_enabled ? prefs.preferred_city || '' : ''),
      categoryId: params.get('category_id') ?? '',
      minRating: params.get('min_rating') ?? '',
      sort: params.get('sort') || 'featured',
      onlineOnly: params.get('online') === '1',
      page: Math.max(1, Number(params.get('page') || 1)),
    });
    vm.zoneKey = zoneOf(vm.city);
    vm.customCity = vm.zoneKey === 'autre';
    fetchResults();
  }

  Object.assign(vm, {
    apply,
    onZoneChange() {
      vm.customCity = vm.zoneKey === 'autre';
      if (vm.customCity) {
        if (zoneOf(vm.city) !== 'autre') vm.city = '';
        return;
      }
      vm.city = vm.zoneKey;
      apply();
    },
    suggest(value) {
      vm.q = value;
      apply();
    },
    goPage(page) {
      const next = Math.min(vm.lastPage, Math.max(1, page));
      go({ ...Object.fromEntries(params), page: next > 1 ? next : null });
    },
    reset() {
      Object.assign(vm, { q: '', city: '', categoryId: '', minRating: '', zoneKey: '', sort: 'featured', onlineOnly: false, customCity: false, page: 1 });
      go({});
    },
    searchCotonou() {
      Object.assign(vm, { q: '', city: 'Cotonou', zoneKey: 'Cotonou' });
      apply();
    },
    activeFilters: () => [vm.q, vm.city, vm.categoryId, vm.minRating, vm.onlineOnly].filter(Boolean).length,
    pages() {
      const start = Math.max(1, vm.page - 2);
      const end = Math.min(vm.lastPage, start + 4);
      return Array.from({ length: end - start + 1 }, (_, i) => start + i);
    },
  });

  publicApi.categories({ signal }).then((categories) => {
    vm.categories = categories.filter((c) => c.is_active !== false);
    view.update();
  }).catch(() => {});
  signal.addEventListener('abort', () => pending?.abort(), { once: true });
  read(query);
  return { update: read };
}
