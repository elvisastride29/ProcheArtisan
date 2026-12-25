import { artisanApi } from '../../api/artisan.js';
import { errorMessage } from '../../api/errors.js';
import { publicApi } from '../../api/public.js';
import { artisanView, quotaReached } from './common.js';
import template from './views/services.js';

export default function servicesPage(element, { signal, navigate }) {
  const vm = { profile: null, offers: [], catalog: [], selected: 0, q: '', status: '', showAdd: false, error: '', quota: null };
  const view = artisanView(element, template, vm, { signal, navigate });
  const fail = (error) => { vm.error = errorMessage(error); };

  function reload() {
    view.load(artisanApi.services({ signal }), (res) => { vm.offers = res.services; }, fail);
    view.load(artisanApi.currentSubscription({ signal }), (res) => { vm.quota = res.usage?.services ?? null; });
  }

  Object.assign(vm, {
    atLimit: () => quotaReached(vm.offers.length, vm.quota?.max),
    quotaHint: () => (vm.quota?.max == null ? '' : `${vm.offers.length} / ${vm.quota.max} services sur la formule Gratuite`),
    openAdd() {
      if (vm.atLimit()) vm.error = 'Quota de services atteint. Passez en Premium pour en ajouter d’autres.';
      else vm.showAdd = true;
    },
    available() {
      const taken = new Set(vm.offers.map((offer) => offer.service.id));
      return vm.catalog.filter((service) => !taken.has(service.id));
    },
    filtered() {
      const needle = vm.q.trim().toLowerCase();
      return vm.offers.filter((offer) => {
        if ((vm.status === 'active' && !offer.is_active) || (vm.status === 'inactive' && offer.is_active)) return false;
        return !needle || [offer.service.name, offer.service.description, offer.service.slug].filter(Boolean).join(' ').toLowerCase().includes(needle);
      });
    },
    activeCount: () => vm.offers.filter((offer) => offer.is_active).length,
    inactiveCount: () => vm.offers.filter((offer) => !offer.is_active).length,
    add() {
      if (!vm.selected) return;
      view.run(async () => {
        await artisanApi.addService(Number(vm.selected));
        vm.selected = 0;
        vm.showAdd = false;
        reload();
      });
    },
    toggle(offer) {
      view.run(async () => {
        await artisanApi.setServiceActive(offer.id, !offer.is_active);
        reload();
      });
    },
  });
  view.update();

  view.load(artisanApi.profile({ signal }), ({ profile }) => {
    vm.profile = profile;
    if (profile?.category?.id) view.load(publicApi.services(profile.category.id, { signal }), (catalog) => { vm.catalog = catalog; });
  });
  reload();
}
