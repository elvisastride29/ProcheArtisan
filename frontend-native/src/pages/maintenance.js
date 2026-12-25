import { html, render } from '../utils/html.js';

export default function maintenancePage(element) {
  render(
    element,
    html`<main class="pa-container pa-below-header">
      <section class="pa-card">
        <h1 class="pa-title">Maintenance en cours</h1>
        <p>La plateforme est temporairement en maintenance. Merci de revenir un peu plus tard.</p>
        <p><a class="pa-btn pa-btn-secondary" href="/">Réessayer</a></p>
      </section>
    </main>`,
  );
}
