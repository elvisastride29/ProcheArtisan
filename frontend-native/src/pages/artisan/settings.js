// Préférences gardées sur l'appareil (aucune route serveur).
import { artisanView } from './common.js';
import template from './views/settings.js';

const PREFS_KEY = 'pa_artisan_prefs';
const DEFAULTS = {
  notify_demandes: true, notify_status: true, notify_reviews: true, notify_subscription: true, notify_security: true,
  email_weekly_summary: true, theme: 'system', language: 'fr', prioritize_main_zone: true,
};

function read() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(PREFS_KEY)) };
  } catch {
    return { ...DEFAULTS };
  }
}

export default function settingsPage(element, { signal, navigate }) {
  const vm = { saved: false, prefs: read() };
  const view = artisanView(element, template, vm, { signal, navigate });
  const save = () => {
    localStorage.setItem(PREFS_KEY, JSON.stringify(vm.prefs));
    vm.saved = true;
  };

  Object.assign(vm, {
    save,
    reset() {
      vm.prefs = read();
      vm.saved = false;
    },
    resetDefaults() {
      vm.prefs = { ...DEFAULTS };
      save();
    },
  });
  view.update();
}
