import { clientApi } from '../../api/client-space.js';
import { publicApi } from '../../api/public.js';
import { session } from '../../auth/session.js';
import { queryString } from '../../utils/component.js';
import { artisanName, average, clientView, publicationLabel } from './common.js';
import template from './views/dashboard.js';

export default function dashboardPage(element, { signal, navigate }) {
  const vm = { q: '', city: '', requests: [], artisans: [], reviews: [], loaded: false, error: '' };
  const view = clientView(element, template, vm, { signal, navigate });
  const goSearch = () => navigate(`/client/search${queryString({ q: vm.q, city: vm.city })}`);

  async function reload() {
    vm.loaded = false;
    vm.error = '';
    view.update();
    // Les avis et les artisans suggérés sont facultatifs : leur échec ne bloque rien.
    clientApi.reviews({ signal }).then((res) => { vm.reviews = res.reviews ?? []; view.update(); }).catch(() => {});
    publicApi.artisans({ per_page: 6 }, { signal }).then((res) => { vm.artisans = (res.artisans ?? []).slice(0, 3); view.update(); }).catch(() => {});
    try {
      vm.requests = (await clientApi.requests({ signal })).requests ?? [];
    } catch (error) {
      if (error.kind === 'abort') return;
      vm.error = 'Impossible de charger votre tableau de bord.';
    }
    vm.loaded = true;
    view.update();
  }

  Object.assign(vm, {
    reload,
    goSearch,
    artisanName,
    publicationLabel,
    firstName: () => session.user()?.first_name ?? '',
    profileComplete: () => session.user()?.profile_complete !== false,
    todayLabel: () => new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()),
    recentRequests: () => vm.requests.slice(0, 5),
    count: (status) => vm.requests.filter((request) => request.status === status).length,
    reviewsCount: () => vm.reviews.length,
    reviewsAverage: () => average(vm.reviews),
    suggest(value) {
      vm.q = value;
      goSearch();
    },
  });
  reload();
}
