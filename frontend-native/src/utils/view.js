// Liaison entre les gabarits HTML et les données, par attributs data-* (aucune évaluation de code).
// Une clé absente de « values » laisse l'élément inchangé : on peut donc remplir par morceaux.
import { safeUrl } from './html.js';

const cache = new Map();

export async function loadTemplate(url, signal) {
  if (!cache.has(url.href)) {
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error(`Gabarit introuvable : ${url.pathname}`);
    cache.set(url.href, await response.text());
  }
  return cache.get(url.href);
}

const selfAndAll = (root, selector) => [...(root.matches?.(selector) ? [root] : []), ...root.querySelectorAll(selector)];
const words = (value) => (value ? value.split(' ') : []);

function bind(element, target, value) {
  const [kind, ...rest] = target.split('.');
  const name = rest.join('.');
  if (kind === 'class' && name) element.classList.toggle(name, Boolean(value));
  else if (kind === 'style') element.style.setProperty(name, value);
  else if (target === 'class') {
    element.dataset.baseClass ??= element.className;
    element.className = `${element.dataset.baseClass} ${value}`.trim();
  } else if (target === 'checked' || target === 'disabled') element[target] = Boolean(value);
  else if (target === 'value') element.value = value ?? '';
  else if (value === null || value === undefined) element.removeAttribute(target);
  else if (target === 'href') element.setAttribute('href', safeUrl(value));
  // Les portraits de remplacement sont des SVG en data:, générés par l'application.
  else if (target === 'src') element.setAttribute('src', String(value).startsWith('data:image/') ? value : safeUrl(value));
  else element.setAttribute(target, value);
}

export function fill(root, values) {
  const known = (key) => Object.hasOwn(values, key);
  for (const element of selfAndAll(root, '[data-if], [data-unless]')) {
    const ifs = words(element.dataset.if);
    const unless = words(element.dataset.unless);
    if (![...ifs, ...unless].every(known)) continue;
    element.hidden = !ifs.every((key) => values[key]) || unless.some((key) => values[key]);
  }
  for (const element of selfAndAll(root, '[data-text]')) {
    if (known(element.dataset.text)) element.textContent = values[element.dataset.text] ?? '';
  }
  for (const element of selfAndAll(root, '[data-bind]')) {
    for (const pair of words(element.dataset.bind)) {
      // Le dernier « : » sépare la clé : un nom de classe peut en contenir (hover:…).
      const split = pair.lastIndexOf(':');
      const key = pair.slice(split + 1);
      if (known(key)) bind(element, pair.slice(0, split), values[key]);
    }
  }
}

const rendered = new WeakMap();

/** Répète le <template data-list="key">. Chaque nœud garde son élément dans node.item. */
export function list(root, key, items, values = () => ({}), after) {
  const template = root.querySelector(`template[data-list="${key}"]`);
  rendered.get(template)?.forEach((node) => node.remove());
  const nodes = [];
  items.forEach((item, index) => {
    for (const node of [...template.content.cloneNode(true).children]) {
      node.item = item;
      fill(node, values(item, index));
      template.before(node);
      after?.(node, item, index);
      nodes.push(node);
    }
  });
  rendered.set(template, nodes);
}

export function itemOf(element) {
  let node = element;
  while (node && node.item === undefined) node = node.parentElement;
  return node?.item;
}
