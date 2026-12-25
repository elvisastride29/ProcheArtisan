import { publicApi } from '../../api/public.js';
import { session } from '../../auth/session.js';
import { on } from '../../utils/dom.js';
import { formatDate } from '../../utils/format.js';
import { initialsPhoto, photoFallback } from '../../utils/photo.js';
import { fill, itemOf, list } from '../../utils/view.js';
import { publicView } from './view.js';

const CITIES = ['Cotonou', 'Abomey-Calavi', 'Porto-Novo'];
const PREFERRED = ['electricite', 'plomberie', 'climatisation', 'menuiserie', 'maconnerie', 'peinture', 'serrurerie', 'toiture'];
const ICONS = {
  electricite: 'electric_bolt', plomberie: 'plumbing', climatisation: 'ac_unit', menuiserie: 'carpenter', maconnerie: 'foundation',
  peinture: 'format_paint', carrelage: 'grid_view', soudure: 'hardware', serrurerie: 'key', toiture: 'roofing', jardinage: 'yard',
  nettoyage: 'cleaning_services', 'mecanique-auto': 'car_repair', coiffure: 'content_cut', couture: 'checkroom', tapisserie: 'chair',
};

const query = (params) => new URLSearchParams(Object.entries(params).filter(([, value]) => value)).toString();
const rating = (value) => (Number(value) || 0).toFixed(1);
const place = (item) => [item?.city, item?.district].filter(Boolean).join(', ') || 'Zone à confirmer';
const photo = (artisan) => artisan.photo_url || initialsPhoto(artisan.display_name);

export function pickCategories(categories) {
  const remaining = new Map(categories.map((category) => [category.slug, category]));
  const picked = [];
  for (const slug of PREFERRED) {
    if (remaining.has(slug)) picked.push(remaining.get(slug));
    remaining.delete(slug);
  }
  for (const category of remaining.values()) if (picked.length < 8 && ICONS[category.slug]) picked.push(category);
  return picked.slice(0, 8);
}

// Premium d'abord, puis en ligne, puis la note.
export const orderFeatured = (artisans) =>
  [...artisans].sort((a, b) => Number(!!b.is_premium) - Number(!!a.is_premium) || Number(!!b.is_online) - Number(!!a.is_online) || Number(b.rating_average || 0) - Number(a.rating_average || 0));

export default async function homePage(element, { signal, navigate }) {
  await publicView(element, 'home', signal);
  const role = session.user()?.role;
  const form = element.querySelector('[data-on-submit="goSearch"]');
  const search = () => navigate(`/search?${query({ q: form.elements.q.value.trim(), city: form.elements.city.value.trim() })}`);
  // Le nœud répété peut être l’image elle-même (avatars).
  const watch = (node, artisan) => (node.matches('img') ? [node] : node.querySelectorAll('img')).forEach((image) => photoFallback(image, artisan.display_name));

  fill(element, {
    heroImage: '/assets/hero-menuisier.jpg',
    allRequestsLink: role === 'artisan' ? '/artisan/requests/available' : `/login?${query({ tab: 'artisan', redirect: '/artisan/requests/available' })}`,
  });
  list(element, 'cities', CITIES, (city) => ({ place: city }));
  list(element, '1-2-3', [1, 2, 3]);
  list(element, '1-2-3-4', [1, 2, 3, 4]);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    search();
  });
  on(element, 'click', '[data-on-click="searchCity-place"]', (event, target) => {
    form.elements.city.value = itemOf(target);
    search();
  });
  on(element, 'click', '[data-on-click="searchCategory-category"]', (event, target) => navigate(`/search?category_id=${itemOf(target).id}`));

  function showArtisans(artisans, total, error = '') {
    const featured = artisans[0];
    const online = artisans.filter((a) => a.is_online).length;
    const rated = artisans.filter((a) => Number(a.reviews_count) > 0);
    const loaded = artisans !== null;
    fill(element, {
      'heroAvatars-.length': artisans.length,
      totalArtisans: total,
      'totalArtisans-or': total || '—',
      ratingSummary: rated.length ? (rated.reduce((sum, a) => sum + Number(a.rating_average || 0), 0) / rated.length).toFixed(1) : '—',
      featuredArtisan: Boolean(featured),
      'onlineCount-gt-0': online > 0,
      onlineCount: online,
      'not-artisansLoaded': !loaded,
      'artisansLoaded-and-artisansError': Boolean(error),
      artisansError: error,
      'artisansLoaded-and-not-artisansError-and-artisans.length-is-0': !error && !artisans.length,
    });
    if (featured) {
      for (const card of element.querySelectorAll('[data-if~="featuredArtisan"]')) {
        fill(card, {
          'artisans-featured.id': `/artisans/${featured.id}`,
          'photoSrc-featured': photo(featured),
          'featured.display_name': featured.display_name,
          'featured.is_premium': featured.is_premium,
          'featured.category.name-or-Artisan': featured.category?.name || 'Artisan',
          'locationLabel-featured': place(featured.primary_location),
          'ratingLabel-featured.rating_average': rating(featured.rating_average),
          'featured.reviews_count': featured.reviews_count,
        });
        watch(card, featured);
      }
    }
    list(element, 'heroAvatars', artisans.slice(0, 4), (a) => ({ 'photoSrc-avatar': photo(a), 'avatar.display_name': a.display_name }), watch);
    list(element, 'artisans', artisans, (a, i) => ({
      'artisans-a.id': `/artisans/${a.id}`,
      'Voir-le-profil-de-plus-a.display_name': `Voir le profil de ${a.display_name}`,
      'photoSrc-a': photo(a),
      'a.display_name': a.display_name,
      'a.is_premium': a.is_premium,
      'a.is_online': a.is_online,
      'ratingLabel-a.rating_average': rating(a.rating_average),
      'a.category.name-or-Artisan': a.category?.name || 'Artisan',
      'locationLabel-a': place(a.primary_location),
      'a.reviews_count': a.reviews_count,
      'a.presence_label-or-Hors-ligne': a.presence_label || 'Hors ligne',
      'i-times-60-plus-ms': `${i * 60}ms`,
    }), (node, a) => {
      watch(node, a);
      const tags = ((a.specialties ?? []).filter(Boolean).length ? a.specialties.filter(Boolean) : (a.services ?? []).map((offer) => offer.service?.name).filter(Boolean)).slice(0, 3);
      fill(node, { 'specialties-a-.length': tags.length });
      list(node, 'specialties-a', tags, (tag) => ({ tag }));
    });
  }

  function showRequests(requests, error = '') {
    fill(element, {
      'not-requestsLoaded': false,
      'requestsLoaded-and-requestsError': Boolean(error),
      requestsError: error,
      'requestsLoaded-and-not-requestsError-and-recentRequests.length-is-0': !error && !requests.length,
      'requestsLoaded-and-recentRequests.length': requests.length,
    });
    list(element, 'recentRequests', requests, (r, i) => {
      const own = role === 'artisan' || role === 'admin';
      const description = (r.description || '').replace(/\s+/g, ' ').trim();
      const short = { day: 'numeric', month: 'short', year: 'numeric' };
      return {
        'requestPhoto-request': Boolean(r.photo_urls?.[0]),
        photo: r.photo_urls?.[0] ?? null,
        'request.title': r.title,
        'request.service.category.name-or-request.service.name-or-Demande-ouverte': r.service?.category?.name || r.service?.name || 'Demande ouverte',
        'requestExcerpt-request': !description ? 'Le client a publié un besoin ouvert aux artisans concernés.' : description.length <= 140 ? description : `${description.slice(0, 137).trimEnd()}…`,
        'requestLocation-request': place(r),
        'request.preferred_date-request.preferred_date-date-d-MMM-y-Date-à-convenir': r.preferred_date ? formatDate(r.preferred_date, short) : 'Date à convenir',
        'request.created_at-date-d-MMM-y': formatDate(r.created_at, short),
        'requestLink-request': own ? `/${role}/requests/${r.id}` : `/login?${query({ tab: 'artisan', redirect: `/artisan/requests/${r.id}` })}`,
        'i-times-70-plus-ms': `${i * 70}ms`,
      };
    });
  }

  // État initial : squelettes visibles, le reste masqué.
  fill(element, {
    'heroAvatars-.length': false, featuredArtisan: false, 'onlineCount-gt-0': false, ratingSummary: '—', totalArtisans: 0, 'totalArtisans-or': '—',
    'not-artisansLoaded': true, 'artisansLoaded-and-artisansError': false, 'artisansLoaded-and-not-artisansError-and-artisans.length-is-0': false,
    'not-requestsLoaded': true, 'requestsLoaded-and-requestsError': false, 'requestsLoaded-and-not-requestsError-and-recentRequests.length-is-0': false, 'requestsLoaded-and-recentRequests.length': false,
  });

  publicApi.categories({ signal }).then((categories) => {
    list(element, 'categories', pickCategories(categories), (category, i) => ({
      'categoryIcon-category.slug': ICONS[category.slug] || 'handyman',
      'category.name': category.name,
      'category.description-or-Professionnels-vérifiés-près-de-chez-vous.': category.description || 'Professionnels vérifiés près de chez vous.',
      'i-times-60-plus-ms': `${i * 60}ms`,
    }));
  }).catch(() => {});
  publicApi.artisans({ per_page: 8, sort: 'featured' }, { signal })
    .then((res) => showArtisans(orderFeatured(res.artisans), res.meta?.total ?? res.artisans.length))
    .catch((error) => error.kind !== 'abort' && showArtisans([], 0, 'Impossible de charger les artisans pour le moment.'));
  publicApi.recentRequests({ signal })
    .then((res) => showRequests(Array.isArray(res.requests) ? res.requests.slice(0, 3) : []))
    .catch((error) => error.kind !== 'abort' && showRequests([], 'Impossible de charger les demandes pour le moment.'));
}
