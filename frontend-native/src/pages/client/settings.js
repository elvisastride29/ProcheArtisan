// « Mon profil » (/client/profile) et « Paramètres » (/client/settings) partagent cette page.
import { errorMessage } from '../../api/errors.js';
import { auth } from '../../auth/auth.js';
import { session } from '../../auth/session.js';
import { PREFS_KEY, clientView, readPrefs } from './common.js';
import template from './views/settings.js';

export default function settingsPage(element, { path, signal, navigate }) {
  const user = session.user();
  const vm = {
    isProfile: path === '/client/profile',
    firstName: user?.first_name ?? '',
    lastName: user?.last_name ?? '',
    phone: user?.phone ?? '',
    saved: '',
    error: '',
    busy: false,
    prefs: { notifications_requests: true, notifications_reviews: true, notifications_account: true, email_communications: true, location_enabled: false, preferred_city: '', theme: 'system', ...readPrefs() },
  };
  const view = clientView(element, template, vm, { signal, navigate });
  const storePrefs = () => localStorage.setItem(PREFS_KEY, JSON.stringify(vm.prefs));

  async function saveIdentity(message, andPrefs) {
    vm.saved = '';
    if (!vm.firstName.trim() || !vm.lastName.trim()) {
      vm.error = 'Le prénom et le nom sont obligatoires.';
      return;
    }
    vm.busy = true;
    vm.error = '';
    view.update();
    try {
      await auth.updateMe({ first_name: vm.firstName.trim(), last_name: vm.lastName.trim(), phone: vm.phone.trim() || null });
      if (andPrefs) storePrefs();
      vm.saved = message;
    } catch (error) {
      vm.error = errorMessage(error);
    }
    vm.busy = false;
    view.update();
  }

  Object.assign(vm, {
    email: () => session.user()?.email ?? '',
    saveIdentity: () => saveIdentity('Vos informations personnelles ont été enregistrées.', false),
    savePrefs() {
      vm.error = '';
      storePrefs();
      vm.saved = 'Vos préférences ont été enregistrées sur cet appareil.';
    },
    save: () => (vm.isProfile ? vm.saveIdentity() : saveIdentity('Vos informations et préférences ont été enregistrées.', true)),
  });
  view.update();
}
