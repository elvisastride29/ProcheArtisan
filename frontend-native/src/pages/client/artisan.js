import { publicApi } from '../../api/public.js';
import { clientView, phoneDigits } from './common.js';
import template from './views/artisan.js';

export default function artisanPage(element, { params, signal, navigate }) {
  const vm = { artisan: null, error: '', loaded: false };
  const view = clientView(element, template, vm, { signal, navigate });

  Object.assign(vm, {
    locationLabel() {
      const locations = vm.artisan?.locations ?? [];
      if (locations.length) return [...new Set(locations.map((l) => l.city).filter(Boolean))].join(' & ');
      return vm.artisan?.primary_location?.city ?? '';
    },
    primaryCity: () => vm.artisan?.primary_location?.city || vm.artisan?.locations?.find((l) => l.is_primary)?.city || '',
    phoneHref() {
      const digits = phoneDigits(vm.artisan?.contact_phone);
      return digits && vm.artisan?.can_contact !== false ? `tel:+${digits}` : null;
    },
    ask() {
      if (vm.artisan) navigate(`/client/requests/new?artisan=${vm.artisan.id}`);
    },
  });
  view.update();
  publicApi.artisan(Number(params.id), { signal }).then((res) => {
    vm.artisan = res.artisan;
  }).catch((error) => {
    if (error.kind !== 'abort') vm.error = error.message || 'Artisan introuvable.';
  }).finally(() => {
    vm.loaded = true;
    view.update();
  });
}
