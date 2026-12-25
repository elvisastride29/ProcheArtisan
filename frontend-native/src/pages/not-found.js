import { html, render } from '../utils/html.js';

export default function notFoundPage(element) {
  render(
    element,
    html`<main class="pa-container pa-below-header">
      <section class="pa-card">
        <h1 class="pa-title">Page introuvable</h1>
        <p>L’adresse demandée n’existe pas.</p>
        <p><a class="pa-btn pa-btn-primary" href="/">Retour à l’accueil</a></p>
      </section>
    </main>`,
  );
}
