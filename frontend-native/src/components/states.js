import { html } from '../utils/html.js';

export const loading = (label = 'Chargement…') =>
  html`<div class="pa-state" role="status"><span class="pa-spinner" aria-hidden="true"></span><span>${label}</span></div>`;

export const emptyState = (message, icon = 'inbox') =>
  html`<div class="pa-state"><span class="material-symbols-outlined" aria-hidden="true">${icon}</span><span>${message}</span></div>`;

export const errorState = (message) =>
  html`<div class="pa-alert pa-alert-error" role="alert">
    <span>${message}</span>
    <button type="button" class="pa-btn pa-btn-secondary" data-retry>Réessayer</button>
  </div>`;
