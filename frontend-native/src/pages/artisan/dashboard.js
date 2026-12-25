import { artisanApi } from '../../api/artisan.js';
import { session } from '../../auth/session.js';
import { artisanView, completeness, initials, mainLocation, statusLabel } from './common.js';
import template from './views/dashboard.js';

const VERIFICATION = { pending: 'En attente de validation', verified: 'Profil vérifié', rejected: 'Profil refusé', suspended: 'Profil suspendu' };

export default function dashboardPage(element, { signal, navigate }) {
  const vm = { profile: null, requests: [], reviews: [], offers: [], subscription: null, missingProfile: false };
  const view = artisanView(element, template, vm, { signal, navigate });

  Object.assign(vm, {
    statusLabel,
    initialsOf: initials,
    firstName: () => session.user()?.first_name ?? '',
    today: () => new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()),
    count: (status) => vm.requests.filter((request) => request.status === status).length,
    recentRequests: () => vm.requests.slice(0, 5),
    recentReviews: () => vm.reviews.slice(0, 4),
    previewOffers: () => vm.offers.slice(0, 3),
    completenessPct: () => completeness(vm.profile),
    profileComplete: () => completeness(vm.profile) >= 100,
    verificationLabel: () => VERIFICATION[vm.profile?.verification_status] ?? 'Profil incomplet',
    city() {
      const location = mainLocation(vm.profile);
      return location ? [location.city, location.district].filter(Boolean).join(', ') : 'Zone non renseignée';
    },
    stars: (rating) => '★'.repeat(Math.max(0, Math.min(5, Math.round(rating)))),
  });
  view.update();

  view.load(artisanApi.profile({ signal }), (res) => {
    vm.profile = res.profile;
    vm.missingProfile = !res.profile;
  }, () => { vm.missingProfile = true; });
  view.load(artisanApi.requests({ signal }), (res) => { vm.requests = res.requests; });
  view.load(artisanApi.reviews({ signal }), (res) => { vm.reviews = res.reviews; });
  view.load(artisanApi.services({ signal }), (res) => { vm.offers = res.services; });
  view.load(artisanApi.currentSubscription({ signal }), (res) => { vm.subscription = res.subscription; });
}
