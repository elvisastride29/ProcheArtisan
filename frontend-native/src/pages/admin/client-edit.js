import { adminApi } from '../../api/admin.js';
import { adminView, initials } from './common.js';
import template from './views/client-edit.js';

export default function clientEditPage(element, { params, signal, navigate }) {
  const vm = { item: null, first_name: '', last_name: '', phone: '', account_status: 'active', error: '', saved: false };
  const view = adminView(element, template, vm, { signal, navigate });

  Object.assign(vm, {
    initialsOf: () => (vm.item ? initials(vm.item.first_name, vm.item.last_name) : '—'),
    save() {
      if (!vm.item) return;
      view.run(async () => {
        const { first_name, last_name, account_status } = vm;
        await adminApi.updateClient(vm.item.id, { first_name, last_name, phone: vm.phone || null, account_status });
        Object.assign(vm, { saved: true, error: '' });
        navigate(`/admin/clients/${vm.item.id}`);
      });
    },
  });
  view.update();
  view.load(adminApi.client(Number(params.id), { signal }), ({ client }) => {
    Object.assign(vm, { item: client, first_name: client.first_name, last_name: client.last_name, phone: client.phone ?? '', account_status: client.account_status });
  }, (message) => { vm.error = message; });
}
