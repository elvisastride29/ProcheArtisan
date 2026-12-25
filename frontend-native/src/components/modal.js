import { html, render } from '../utils/html.js';

/** Boîte de confirmation basée sur <dialog> (Échap et focus gérés par le navigateur). */
export function confirmModal({ title, message, confirmLabel = 'Confirmer', signal }) {
  const dialog = Object.assign(document.createElement('dialog'), { className: 'pa-modal' });
  render(
    dialog,
    html`<form method="dialog">
      <h2 class="pa-title">${title}</h2>
      <p>${message}</p>
      <div class="pa-actions">
        <button class="pa-btn pa-btn-secondary" value="cancel">Annuler</button>
        <button class="pa-btn pa-btn-primary" value="ok">${confirmLabel}</button>
      </div>
    </form>`,
  );
  document.body.append(dialog);
  return new Promise((resolve) => {
    dialog.addEventListener('close', () => {
      dialog.remove();
      resolve(dialog.returnValue === 'ok');
    });
    signal?.addEventListener('abort', () => dialog.close('cancel'), { once: true });
    dialog.showModal();
  });
}
