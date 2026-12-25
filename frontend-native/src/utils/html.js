// Gabarits HTML avec échappement automatique : toute valeur interpolée est échappée,
// sauf si elle vient elle-même de html``. Règle : les attributs sont toujours entre guillemets.
class SafeHtml {
  constructor(value) {
    this.value = value;
  }

  toString() {
    return this.value;
  }
}

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ENTITIES[char]);
}

function stringify(value) {
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map(stringify).join('');
  if (value === null || value === undefined || value === false) return '';
  return escapeHtml(value);
}

export function html(strings, ...values) {
  return new SafeHtml(strings.reduce((out, chunk, i) => out + stringify(values[i - 1]) + chunk));
}

export function render(element, content) {
  if (!(content instanceof SafeHtml)) {
    throw new TypeError('render() attend le résultat de html``');
  }
  element.innerHTML = content.value;
  return element;
}

// Pour href/src issus de données : bloque javascript:, data:, etc.
export function safeUrl(url) {
  const value = String(url ?? '').trim();
  return /^(https?:|mailto:|tel:|blob:|\/(?!\/))/i.test(value) ? value : '#';
}
