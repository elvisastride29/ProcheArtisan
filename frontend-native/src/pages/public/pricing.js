import { publicApi } from '../../api/public.js';
import { session } from '../../auth/session.js';
import { formatNumber } from '../../utils/format.js';
import { fill, list } from '../../utils/view.js';
import { faq } from './faq.js';
import { publicView } from './view.js';

export default async function pricingPage(element, { signal }) {
  await publicView(element, 'pricing', signal);
  faq(element);
  const artisan = session.user()?.role === 'artisan';
  fill(element, { loading: true, error: '', 'not-loading-and-not-error-and-plans.length-is-0': false });

  let plans;
  try {
    plans = (await publicApi.subscriptionPlans({ signal })).sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  } catch (error) {
    if (error.kind !== 'abort') fill(element, { loading: false, error: 'Impossible de charger les formules pour le moment.' });
    return;
  }
  fill(element, { loading: false, 'not-loading-and-not-error-and-plans.length-is-0': !plans.length });

  const top = Math.max(0, ...plans.map((p) => Number(p.price_amount ?? 0)));
  const featured = (p) => (plans.some((x) => x.slug === 'premium') ? p.slug === 'premium' : top > 0 && Number(p.price_amount) === top);
  const duration = (p) => {
    if (p.is_free || Number(p.price_amount) <= 0) return 'pour toujours';
    return p.duration_days === 30 ? '/ mois' : p.duration_days === 365 ? '/ an' : `/ ${p.duration_days} jours`;
  };
  list(element, 'plans', plans, (p, i) => {
    const best = featured(p);
    const premium = p.slug === 'premium';
    const compare = Number(p.compare_at_amount ?? 0);
    const price = Number(p.price_amount ?? 0);
    return {
      'isFeatured-plan': best,
      'not-isFeatured-plan': !best,
      'isFeatured-plan-Visibilité-prioritaire-Pour-démarrer': best ? 'Visibilité prioritaire' : 'Pour démarrer',
      'isFeatured-plan-Sans-engagement-paiement-Mobile-Money-à-l-activation-Sans-carte-vous-pourrez-passer-en-Premium-plus-tard': best ? 'Sans engagement — paiement Mobile Money à l’activation' : 'Sans carte — vous pourrez passer en Premium plus tard',
      'plan.name': p.name,
      'plan.is_active': p.is_active,
      'plan.description': p.description,
      'compareLabel-plan': compare > price,
      compare: compare > price ? formatNumber(Math.round(compare)) : '',
      'priceLabel-plan': formatNumber(Math.round(price)),
      'currency-plan': p.display_currency || (p.currency === 'XOF' ? 'FCFA' : p.currency),
      'durationLabel-plan': duration(p),
      'choosePlanLink-plan': artisan ? '/artisan/subscription' : '/register/artisan',
      'choosePlanLabel-plan': artisan ? (premium ? 'Passer en Premium' : 'Gérer mon abonnement') : premium ? 'Choisir Premium' : 'Commencer gratuitement',
      'i-times-80-plus-ms': `${i * 80}ms`,
    };
  }, (node, p) => list(node, 'features-plan', (p.features ?? []).filter(Boolean), (feature) => ({ feature })));
}
