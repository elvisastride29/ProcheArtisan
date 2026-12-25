import { auth } from '../../auth/auth.js';
import { session } from '../../auth/session.js';
import { adminView, initials } from './common.js';
import template from './views/profile.js';

export default function profilePage(element, { signal, navigate }) {
  const user = session.user();
  const vm = { first_name: user?.first_name ?? '', last_name: user?.last_name ?? '', phone: user?.phone ?? '', error: '', saved: '' };
  const view = adminView(element, template, vm, { signal, navigate });

  Object.assign(vm, {
    initialsOf() {
      const current = session.user();
      return current ? initials(current.first_name, current.last_name) : 'A';
    },
    save() {
      view.run(async () => {
        await auth.updateMe({ first_name: vm.first_name, last_name: vm.last_name, phone: vm.phone || null });
        Object.assign(vm, { saved: 'Profil enregistré.', error: '' });
      });
    },
  });
  view.update();
}
