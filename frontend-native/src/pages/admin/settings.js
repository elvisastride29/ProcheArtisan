import { adminApi } from '../../api/admin.js';
import { adminView } from './common.js';
import template from './views/settings.js';

export default function settingsPage(element, { signal, navigate }) {
  const vm = { items: [], drafts: {}, error: '', saved: '', tab: 'general' };
  const view = adminView(element, template, vm, { signal, navigate });
  const fill = () => vm.items.forEach((s) => { vm.drafts[s.key] = s.value; });

  Object.assign(vm, {
    bool: (key) => Boolean(vm.drafts[key]),
    setBool: (key, value) => { vm.drafts[key] = value; },
    str: (key) => (vm.drafts[key] == null ? '' : String(vm.drafts[key])),
    num: (key) => Number(vm.drafts[key] ?? 0),
    setNum: (key, value) => { vm.drafts[key] = Number(value); },
    navClass(tab) {
      const base = 'settings-nav-item w-full flex items-center justify-between px-sm py-xs rounded-lg font-label-md text-label-md transition-all text-left';
      return vm.tab === tab
        ? `${base} bg-primary text-on-primary font-semibold shadow-sm`
        : `${base} text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface`;
    },
    reset() {
      fill();
      Object.assign(vm, { saved: '', error: '' });
    },
    save() {
      view.run(async () => {
        vm.items = (await adminApi.updateSettings(vm.drafts)).settings;
        Object.assign(vm, { saved: 'Paramètres enregistrés.', error: '' });
      });
    },
  });
  view.update();
  view.load(adminApi.settings({ signal }), (res) => {
    vm.items = res.settings;
    fill();
  });
}
