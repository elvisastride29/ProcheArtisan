import { html } from '../utils/html.js';

export function logo({ inverse = false, compact = false, svgClass = 'brand-logo-mark' } = {}) {
  return html`<span class="brand-logo ${inverse ? 'is-inverse' : ''} ${compact ? 'is-compact' : ''}">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" role="img" aria-label="ProcheArtisan" class="${svgClass}">
      <rect width="40" height="40" rx="10" fill="#006a42" />
      <circle cx="13.2" cy="15.2" r="3.15" fill="#ffffff" />
      <path fill="#ffffff" d="M8.4 26.6c0-3.05 2.05-5.05 4.8-5.05s4.8 2 4.8 5.05H8.4Z" />
      <circle cx="26.8" cy="15.2" r="3.15" fill="#ffffff" />
      <path fill="#ffffff" d="M22 26.6c0-3.05 2.05-5.05 4.8-5.05s4.8 2 4.8 5.05H22Z" />
      <rect x="16.2" y="20.05" width="7.6" height="2.3" rx="1.15" fill="#ffffff" />
    </svg>
    ${compact ? '' : html`<span class="brand-logo-word"><span class="brand-logo-proche">Proche</span><span class="brand-logo-artisan">Artisan</span></span>`}
  </span>`;
}
