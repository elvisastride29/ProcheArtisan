import { emptyState, loading } from '../components/states.js';
import { confirmModal } from '../components/modal.js';
import { toast } from '../components/toast.js';
import { on } from '../utils/dom.js';
import { html, render } from '../utils/html.js';

export default function componentsDemoPage(element, { signal }) {
  render(
    element,
    html`<main class="pa-container pa-below-header">
      <section class="pa-card">
        <h1 class="pa-title">Composants de base</h1>
        <div class="pa-actions">
          <button type="button" class="pa-btn pa-btn-primary" data-modal>Ouvrir une modale</button>
          <button type="button" class="pa-btn pa-btn-secondary" data-toast>Afficher une notification</button>
          <button type="button" class="pa-btn pa-btn-danger">Action destructive</button>
          <button type="button" class="pa-btn pa-btn-primary" disabled>Désactivé</button>
        </div>
        <label class="pa-field"><span>Champ</span><input class="pa-input" placeholder="Saisie"></label>
        <label class="pa-field"><span>Liste</span><select class="pa-input"><option>Cotonou</option><option>Porto-Novo</option></select></label>
        <p class="pa-alert pa-alert-error">Message d’erreur</p>
        <p class="pa-alert pa-alert-success">Message de succès</p>
        ${loading()}
        ${emptyState('Aucun élément.')}
      </section>
    </main>`,
  );
  on(element, 'click', '[data-toast]', () => toast('Enregistré.', { type: 'success' }));
  on(element, 'click', '[data-modal]', async () => {
    const ok = await confirmModal({ title: 'Confirmation', message: 'Voulez-vous continuer ?', signal });
    toast(ok ? 'Confirmé.' : 'Annulé.');
  });
}
