import { artisanApi } from '../../api/artisan.js';
import { errorMessage } from '../../api/errors.js';
import { publicApi } from '../../api/public.js';
import { artisanView, formatFcfa, quotaLabel, quotaPercent } from './common.js';
import template from './views/subscription.js';

const STATUS = { active: 'Actif', pending: 'En attente', cancelled: 'Annulé', expired: 'Expiré' };

export default function subscriptionPage(element, { signal, navigate }) {
  const vm = { current: null, history: [], plans: [], usage: null, error: '', modal: '', selectedPlanId: null, formatFcfa, quotaLabel, quotaPercent };
  const view = artisanView(element, template, vm, { signal, navigate });
  const displayCurrency = (plan) => plan?.display_currency || (plan?.currency === 'XOF' ? 'FCFA' : plan?.currency) || 'FCFA';

  function reload() {
    view.load(artisanApi.currentSubscription({ signal }), (res) => {
      vm.current = res.subscription;
      vm.usage = res.usage ?? null;
    });
    view.load(artisanApi.subscriptions({ signal }), (res) => { vm.history = res.subscriptions; });
  }

  const change = (action) => view.run(async () => {
    await action();
    vm.modal = '';
    reload();
  });

  Object.assign(vm, {
    displayCurrency,
    priceLabel: (plan) => formatFcfa(plan?.price_amount, displayCurrency(plan)),
    isCurrent: (plan) => vm.current?.plan?.id === plan.id && vm.current?.status === 'active',
    statusLabel: (status) => STATUS[status ?? ''] ?? (status || 'Aucun'),
    isFree: (plan) => !!plan?.is_free || Number(plan?.price_amount ?? 0) <= 0,
    currentFeatures: () => vm.current?.plan?.features ?? [],
    planFeatures: (plan) => plan.features ?? [],
    remainingLabel(used, max, unit) {
      if (max == null) return 'Volume illimité activé sur votre formule actuelle';
      const left = Math.max(0, max - used);
      return left > 0 ? `${left} ${unit} encore disponibles` : 'Quota atteint — passez en Premium pour continuer';
    },
    subscribe(plan) {
      const id = plan?.id ?? (vm.selectedPlanId ? Number(vm.selectedPlanId) : null) ?? vm.current?.plan?.id;
      if (!id) {
        vm.error = 'Choisissez une formule.';
        return;
      }
      change(() => artisanApi.subscribe(id));
    },
    cancel() {
      if (vm.current) change(() => artisanApi.cancelSubscription(vm.current.id));
    },
  });
  view.update();
  reload();
  view.load(publicApi.subscriptionPlans({ signal }), (plans) => { vm.plans = plans; }, (error) => { vm.error = errorMessage(error); });
}
