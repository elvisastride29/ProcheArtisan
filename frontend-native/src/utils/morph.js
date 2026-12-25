// Met à jour le DOM sans le reconstruire : la saisie, le focus et les lecteurs audio sont conservés.
// Un élément [data-keep] appartient à un composant : son contenu n'est jamais touché.
const same = (a, b) =>
  a.nodeType === b.nodeType && a.nodeName === b.nodeName && (a.nodeType !== 1 || a.getAttribute('data-keep') === b.getAttribute('data-keep'));

function patch(from, to) {
  if (from.nodeType !== 1) {
    if (from.nodeValue !== to.nodeValue) from.nodeValue = to.nodeValue;
    return;
  }
  if (from.hasAttribute('data-keep')) return;
  for (const { name } of [...from.attributes]) if (!to.hasAttribute(name)) from.removeAttribute(name);
  for (const { name, value } of [...to.attributes]) if (from.getAttribute(name) !== value) from.setAttribute(name, value);
  if (from.type === 'checkbox' || from.type === 'radio') from.checked = to.hasAttribute('checked');
  patchChildren(from, to);
}

function patchChildren(from, to) {
  let current = from.firstChild;
  for (const next of [...to.childNodes]) {
    if (current && same(current, next)) {
      patch(current, next);
      current = current.nextSibling;
      continue;
    }
    const keep = next.nodeType === 1 ? next.getAttribute('data-keep') : null;
    const kept = keep && [...from.children].find((child) => child.getAttribute('data-keep') === keep);
    from.insertBefore(kept || next, current);
  }
  while (current) {
    const following = current.nextSibling;
    current.remove();
    current = following;
  }
}

export function morph(root, markup) {
  const template = document.createElement('template');
  template.innerHTML = String(markup);
  patchChildren(root, template.content);
  // Les valeurs de champs sont appliquées après coup (nécessaire pour <select>).
  for (const field of root.querySelectorAll('[data-value]')) {
    if (field.closest('[data-view]') === root && field.value !== field.dataset.value) field.value = field.dataset.value;
  }
}
