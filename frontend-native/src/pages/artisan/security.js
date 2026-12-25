import { auth } from '../../auth/auth.js';
import { artisanView } from './common.js';
import template from './views/security.js';

export default function securityPage(element, { signal, navigate }) {
  const vm = { current_password: '', password: '', password_confirmation: '', error: '', saved: '', showCurrent: false, showNew: false, showConfirm: false };
  const view = artisanView(element, template, vm, { signal, navigate });

  Object.assign(vm, {
    strengthLabel() {
      const { length } = vm.password;
      if (!length) return 'Non renseigné';
      if (length < 8) return 'Trop court';
      return length < 12 ? 'Correct' : 'Fort';
    },
    mismatch: () => vm.password_confirmation.length > 0 && vm.password !== vm.password_confirmation,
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
