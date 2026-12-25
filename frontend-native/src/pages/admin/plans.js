import { adminApi } from '../../api/admin.js';
import { adminView } from './common.js';
import template from './views/plans.js';

const slugFromName = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export default function plansPage(element, { signal, navigate }) {
  const vm = { items: [], name: '', slug: '', price_amount: 0, currency: 'XOF', duration_days: 30, description: '', error: '', showForm: false };
  const view = adminView(element, template, vm, { signal, navigate });
  const reload = () => view.load(adminApi.plans({ signal }), (res) => { vm.items = res.plans; });
  const formatPrice = (item) => `${Number(item.price_amount).toLocaleString('fr-FR')} ${item.currency}`;

  Object.assign(vm, {
    reload,
    formatPrice,
    activeCount: () => vm.items.filter((item) => item.is_active).length,
    inactiveCount: () => vm.items.filter((item) => !item.is_active).length,
    lowestPriceLabel() {
      const active = vm.items.filter((item) => item.is_active);
      return active.length ? formatPrice(active.reduce((min, item) => (Number(item.price_amount) < Number(min.price_amount) ? item : min))) : '—';
    },
    durationLabel: (days) => ({ 30: '30 jours', 90: '3 mois', 365: '1 an' })[days] ?? `${days} jours`,
    onNameChange(value) {
      vm.name = value;
      vm.slug = slugFromName(value);
    },
    add() {
      const name = vm.name.trim();
      const slug = vm.slug.trim() || slugFromName(name);
      if (!name || !slug) {
        vm.error = 'Le nom du plan est obligatoire.';
        return;
      }
      vm.error = '';
      view.run(async () => {
        const { price_amount, currency, duration_days } = vm;
        await adminApi.createPlan({ name, slug, price_amount, currency, duration_days, description: vm.description || null });
        Object.assign(vm, { name: '', slug: '', description: '', price_amount: 0, duration_days: 30, showForm: false });
        reload();
      });
    },
    deactivate: (item) => view.run(async () => {
      await adminApi.deactivatePlan(item.id);
      reload();
    }),
  });
  view.update();
  reload();
}
