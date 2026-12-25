import { errorMessage } from '../../api/errors.js';
import { auth } from '../../auth/auth.js';
import { session } from '../../auth/session.js';
import { clientView } from './common.js';
import template from './views/security.js';

export function passwordStrength(value) {
  if (!value) return 0;
  return [value.length >= 8, value.length >= 12, /[A-Z]/.test(value) && /[a-z]/.test(value), /\d/.test(value) || /[^A-Za-z0-9]/.test(value)].filter(Boolean).length;
}

export default function securityPage(element, { signal, navigate }) {
  const vm = { current_password: '', password: '', password_confirmation: '', error: '', saved: '', busy: false, showCurrent: false, showNew: false, showConfirm: false };
  const view = clientView(element, template, vm, { signal, navigate });
  const clear = () => Object.assign(vm, { current_password: '', password: '', password_confirmation: '' });

  Object.assign(vm, {
    isGoogle: () => (session.user()?.auth_provider || '').toLowerCase() === 'google',
    email: () => session.user()?.email ?? '',
    strength: () => passwordStrength(vm.password),
    strengthLabel: () => ['Non renseigné', 'Trop court', 'Correct', 'Solide', 'Fort'][passwordStrength(vm.password)],
    mismatch: () => vm.password_confirmation.length > 0 && vm.password !== vm.password_confirmation,
    canSubmit: () => !vm.busy && vm.current_password.length > 0 && vm.password.length >= 8 && vm.password === vm.password_confirmation,
    reset() {
      clear();
      vm.error = '';
      vm.saved = '';
    },
    async save() {
      if (vm.isGoogle() || !vm.canSubmit()) return;
      vm.busy = true;
      vm.error = '';
      vm.saved = '';
      view.update();
      try {
        const { current_password, password, password_confirmation } = vm;
        await auth.updatePassword({ current_password, password, password_confirmation });
        clear();
        vm.saved = 'Votre mot de passe a été modifié.';
      } catch (error) {
        vm.error = errorMessage(error);
      }
      vm.busy = false;
      view.update();
    },
  });
  view.update();
}
