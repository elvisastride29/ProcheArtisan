import { auth } from '../../auth/auth.js';
import { adminView } from './common.js';
import template from './views/security.js';

export default function securityPage(element, { signal, navigate }) {
  const vm = { current_password: '', password: '', password_confirmation: '', error: '', saved: '', showCurrent: false, showNew: false, showConfirm: false };
  const view = adminView(element, template, vm, { signal, navigate });

  Object.assign(vm, {
    save() {
      view.run(async () => {
        const { current_password, password, password_confirmation } = vm;
        await auth.updatePassword({ current_password, password, password_confirmation });
        Object.assign(vm, { saved: 'Mot de passe mis à jour.', error: '', current_password: '', password: '', password_confirmation: '' });
      });
    },
  });
  view.update();
}
