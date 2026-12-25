import { errorMessage } from '../../api/errors.js';
import { publicApi } from '../../api/public.js';
import { on } from '../../utils/dom.js';
import { initialsPhoto, photoFallback } from '../../utils/photo.js';
import { fill, itemOf, list } from '../../utils/view.js';
import { publicView } from './view.js';

const CITIES = ['Cotonou', 'Abomey-Calavi', 'Porto-Novo', 'Parakou', 'Ouidah', 'Abomey', 'Bohicon'];
const PREFERRED = ['electricite', 'plomberie', 'climatisation', 'menuiserie', 'maconnerie', 'peinture', 'serrurerie', 'toiture', 'soudure', 'jardinage', 'nettoyage', 'mecanique-auto'];

export function normalizeCity(city) {
  const trimmed = city.trim();
  return CITIES.find((known) => known.toLowerCase() === trimmed.toLowerCase()) ?? trimmed;
}

export function readFilters(params) {
  const sort = params.get('sort');
  return {
    q: params.get('q') ?? '',
    city: normalizeCity(params.get('city') ?? ''),
    categoryId: Number(params.get('category_id')) || 0,
    online: params.get('online') === '1',
    minRating: Number(params.get('min_rating')) || 0,
    sort: ['featured', 'rating', 'reviews'].includes(sort) ? sort : 'featured',
    page: Number(params.get('page')) || 1,
  };
}

export function searchUrl(f) {
  const params = new URLSearchParams();
  if (f.q) params.set('q', f.q);
  if (f.city) params.set('city', f.city);
  if (f.categoryId) params.set('category_id', f.categoryId);
  if (f.online) params.set('online', '1');
  if (f.minRating) params.set('min_rating', f.minRating);
  if (f.sort !== 'featured') params.set('sort', f.sort);
  if (f.page > 1) params.set('page', f.page);
  return params.size ? `/search?${params}` : '/search';
}

export default async function searchPage(element, { signal, navigate, query }) {
  await publicView(element, 'search', signal);
  const form = element.querySelector('[data-on-submit="applySearch"]');
  const sortSelect = element.querySelector('[name="sort"]');
  let filters = readFilters(query);
  let categories = [];
  let artisans = [];
  let lastPage = 1;
  let filtersOpen = false;
  let pending = null;

  const apply = (patch) => {
    setFiltersOpen(false);
    navigate(searchUrl({ ...filters, page: 1, ...patch }));
  };

  function setFiltersOpen(open) {
    filtersOpen = open;
    fill(element, { filtersOpen: open });
  }

  function chips() {
    const category = categories.find((c) => c.id === filters.categoryId);
    return [
      filters.q && { key: 'q', label: filters.q, reset: { q: '' } },
      category && { key: 'category', label: category.name, reset: { categoryId: 0 } },
      filters.city && { key: 'city', label: filters.city, reset: { city: '' } },
      filters.online && { key: 'online', label: 'En ligne', reset: { online: false } },
      filters.minRating > 0 && { key: 'rating', label: `${filters.minRating.toFixed(1)}★ et plus`, reset: { minRating: 0 } },
    ].filter(Boolean);
  }

  function showFilters() {
    if (document.activeElement !== form.elements.q) form.elements.q.value = filters.q;
    if (document.activeElement !== form.elements.city) form.elements.city.value = filters.city;
    sortSelect.value = filters.sort;
    const active = chips();
    const quick = categories.filter((c) => PREFERRED.includes(c.slug) || c.id === filters.categoryId);
    list(element, 'featuredCategories', quick.slice(0, 8), (c) => ({ 'category.name': c.name, 'categoryId-is-category.id': c.id === filters.categoryId }));
    list(element, 'filterCategories', quick, (c) => ({ 'category.name': c.name, 'categoryId-is-category.id': c.id === filters.categoryId }));
    list(element, 'cities', CITIES, (city) => ({ place: city, 'city-is-place': filters.city === city }));
    list(element, 'activeFilters', active, (chip) => ({ 'chip.label': chip.label }));
    fill(element, {
      'categories.length': categories.length,
      'activeFilters-.length': active.length,
      'categoryId-is-0': filters.categoryId === 0,
      'not-city': !filters.city,
      'city-and-not-cities.includes-city': Boolean(filters.city) && !CITIES.includes(filters.city),
      city: filters.city,
      'custom-city': Boolean(filters.city) && !CITIES.includes(filters.city),
      'not-onlineOnly': !filters.online,
      onlineOnly: filters.online,
      'minRating-is-0': filters.minRating === 0,
      'minRating-is-4': filters.minRating === 4,
      'minRating-is-4.5': filters.minRating === 4.5,
      resultsLabel: filters.city ? `à ${filters.city}` : 'sur tout le Bénin',
      filtersOpen,
    });
  }

  function showResults({ loading = false, loaded = false, error = '', total = 0 }) {
    fill(element, {
      total,
      'total-gt-1-s': total > 1 ? 's' : '',
      'loading-and-not-artisans.length': loading && !artisans.length,
      'loading-and-artisans.length': loading && artisans.length > 0,
      error,
      'loaded-and-not-loading-and-not-error-and-artisans.length-is-0': loaded && !loading && !error && !artisans.length,
      'lastPage-gt-1': lastPage > 1,
      page: filters.page,
      lastPage,
      'page-lte-1': filters.page <= 1,
      'page-gte-lastPage': filters.page >= lastPage,
    });
    list(element, 'artisans', artisans, (a, i) => ({
      'artisans-a.id': `/artisans/${a.id}`,
      'Voir-le-profil-de-plus-a.display_name': `Voir le profil de ${a.display_name}`,
      'photoSrc-a': a.photo_url || initialsPhoto(a.display_name),
      'a.display_name': a.display_name,
      'a.is_premium': a.is_premium,
      'a.is_online': a.is_online,
      'ratingLabel-a.rating_average': (Number(a.rating_average) || 0).toFixed(1),
      'a.category.name-or-Artisan': a.category?.name || 'Artisan',
      'locationLabel-a': [a.primary_location?.city, a.primary_location?.district].filter(Boolean).join(', ') || 'Zone à confirmer',
      'a.reviews_count': a.reviews_count,
      'a.presence_label-or-Hors-ligne': a.presence_label || 'Hors ligne',
      'i-times-50-plus-ms': `${i * 50}ms`,
    }), (node, a) => {
      node.querySelectorAll('img').forEach((image) => photoFallback(image, a.display_name));
      const own = (a.specialties ?? []).filter(Boolean);
      const tags = (own.length ? own : (a.services ?? []).map((offer) => offer.service?.name).filter(Boolean)).slice(0, 3);
      fill(node, { 'specialties-a-.length': tags.length });
      list(node, 'specialties-a', tags, (tag) => ({ tag }));
    });
  }

  async function search() {
    pending?.abort();
    const request = (pending = new AbortController());
    signal.addEventListener('abort', () => request.abort(), { once: true });
    showResults({ loading: true, total: artisans.length });
    try {
      const res = await publicApi.artisans(
        { q: filters.q, city: filters.city, category_id: filters.categoryId || undefined, online: filters.online ? 1 : undefined, min_rating: filters.minRating || undefined, sort: filters.sort, per_page: 12, page: filters.page },
        { signal: request.signal },
      );
      artisans = res.artisans;
      lastPage = res.meta?.last_page ?? 1;
      filters.page = res.meta?.current_page ?? filters.page;
      showResults({ loaded: true, total: res.meta?.total ?? artisans.length });
    } catch (error) {
      if (error.kind === 'abort') return;
      artisans = [];
      showResults({ loaded: true, error: errorMessage(error, 'Recherche impossible.') });
    }
  }

  list(element, '1-2-3-4', [1, 2, 3, 4]);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply({ q: form.elements.q.value.trim(), city: normalizeCity(form.elements.city.value) });
  });
  const click = (action, handler) => on(element, 'click', `[data-on-click="${action}"]`, handler);
  const change = (action, handler) => on(element, 'change', `[data-on-change="${action}"]`, handler);
  click('applyQuickCategory-category', (e, t) => apply({ q: '', categoryId: filters.categoryId === itemOf(t).id ? 0 : itemOf(t).id }));
  click('filtersOpen-true', () => setFiltersOpen(true));
  click('filtersOpen-false', () => setFiltersOpen(false));
  click('reset', () => apply(readFilters(new URLSearchParams())));
  click('clearChip-chip.key', (e, t) => apply(itemOf(t).reset));
  click('goPage-page-minus-1', () => apply({ page: filters.page - 1 }));
  click('goPage-page-plus-1', () => apply({ page: filters.page + 1 }));
  change('applyCategory-0', () => apply({ categoryId: 0 }));
  change('applyCategory-category.id', (e, t) => apply({ categoryId: itemOf(t).id }));
  change('applyCity', () => apply({ city: '' }));
  change('applyCity-place', (e, t) => apply({ city: itemOf(t) }));
  change('applyOnline-false', () => apply({ online: false }));
  change('applyOnline-true', () => apply({ online: true }));
  change('applyMinRating-0', () => apply({ minRating: 0 }));
  change('applyMinRating-4', () => apply({ minRating: 4 }));
  change('applyMinRating-4.5', () => apply({ minRating: 4.5 }));
  change('applySort', () => apply({ sort: sortSelect.value }));

  showFilters();
  publicApi.categories({ signal }).then((all) => {
    const rank = (c) => (PREFERRED.indexOf(c.slug) + 1 || PREFERRED.length + 1);
    categories = all.filter((c) => c.is_active !== false).sort((a, b) => rank(a) - rank(b));
    showFilters();
  }).catch(() => {});
  search();

  // Un changement de filtres (URL) met la page à jour sans la reconstruire.
  return {
    update(params) {
      filters = readFilters(params);
      showFilters();
      search();
    },
  };
}
