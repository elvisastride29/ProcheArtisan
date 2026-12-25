// Vue réactive minimale : « template(vm) » produit le balisage, les actions modifient « vm »,
// puis la vue est mise à jour. Les fonctions posées dans le gabarit passent par vm.act().
import { safeUrl } from './html.js';
import { formatDate } from './format.js';
import { morph } from './morph.js';

const EVENTS = ['click', 'change', 'input', 'submit', 'pointerdown', 'pointerup', 'pointercancel', 'contextmenu'];

// Formats repris des gabarits Angular, affichés en français.
function date(value, format) {
  if (!value) return '';
  const time = () => formatDate(value, { hour: '2-digit', minute: '2-digit' });
  if (format === 'HH:mm') return time();
  // Format « short » d'Angular, et formats sans jour (« MMM y »).
  if (format === 'short') return date(value, 'dd/MM/y HH:mm');
  if (!format.includes('d')) return formatDate(value, { month: 'short', year: 'numeric' });
  const month = format.includes('/') ? '2-digit' : format.includes('MMMM') ? 'long' : 'short';
  const day = formatDate(value, { day: 'numeric', month, year: 'numeric' });
  if (!format.includes('HH')) return day;
  if (format.includes('à')) return `${day} à ${time()}`;
  return `${day}${format.includes(',') ? ',' : ''} ${time()}`;
}

export function queryString(params) {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== null && value !== undefined && value !== '')).toString();
  return query ? `?${query}` : '';
}

const helpers = {
  date,
  queryString,
  url: (value) => safeUrl(value),
  path: (value) => (Array.isArray(value) ? value.join('/') : value),
  each: (list) => list ?? [],
  typed: (previous, value) => {
    if (typeof previous !== 'number') return value;
    return value === '' ? null : Number(value);
  },
};

/** slots : { nom: (élément, signal) => … } pour les composants placés en [data-keep="nom"]. */
export function createView(element, template, vm, { signal, slots = {}, after } = {}) {
  let handlers = [];
  const mounted = new Map();
  element.setAttribute('data-view', '');
  Object.assign(vm, helpers, { act: (handler) => handlers.push(handler) - 1 });

  function mountSlots() {
    for (const [node, controller] of mounted) {
      if (element.contains(node)) continue;
      controller.abort();
      mounted.delete(node);
    }
    for (const node of element.querySelectorAll('[data-keep]')) {
      if (mounted.has(node) || node.parentElement.closest('[data-view]') !== element) continue;
      const controller = new AbortController();
      mounted.set(node, controller);
      slots[node.dataset.keep]?.(node, controller.signal);
    }
  }

  function update() {
    if (signal?.aborted) return;
    handlers = [];
    morph(element, template(vm));
    // Comme Angular : la validation est faite par la page, pas par le navigateur.
    for (const form of element.querySelectorAll('form')) form.noValidate = true;
    mountSlots();
    after?.();
  }

  function listen(event) {
    // Les événements d'un composant imbriqué sont traités par sa propre vue.
    if (event.target.closest('[data-view]') !== element) return;
    const attribute = `data-${event.type}`;
    const current = handlers;
    let ran = false;
    for (let node = event.target; node && node !== element && !event.cancelBubble; node = node.parentElement) {
      const index = node.getAttribute(attribute);
      if (index === null) continue;
      if (event.type === 'submit') event.preventDefault();
      current[index]?.(event);
      ran = true;
    }
    if (ran) update();
  }

  for (const type of EVENTS) element.addEventListener(type, listen);
  signal?.addEventListener('abort', () => {
    for (const type of EVENTS) element.removeEventListener(type, listen);
    for (const controller of mounted.values()) controller.abort();
  }, { once: true });
  return { update };
}
