import { artisanApi } from '../../api/artisan.js';
import { errorMessage } from '../../api/errors.js';
import { artisanView, statusLabel } from './common.js';
import template from './views/available-requests.js';

export default function availableRequestsPage(element, { signal, navigate }) {
  const vm = { items: [], loaded: false, error: '' };
  const view = artisanView(element, template, vm, { signal, navigate });

  function reload() {
    vm.loaded = false;
    vm.error = '';
    view.update();
    view.load(
      artisanApi.availableRequests({ signal }),
      (res) => {
        vm.items = Array.isArray(res.requests) ? res.requests : [];
        vm.loaded = true;
      },
      (error) => {
        vm.error = errorMessage(error);
        vm.loaded = true;
      },
    );
  }

  Object.assign(vm, { reload, statusLabel, location: (r) => [r.city, r.district].filter(Boolean).join(' — ') });
  reload();
}
