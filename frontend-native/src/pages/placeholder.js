import { session } from '../auth/session.js';
import { fullName } from '../utils/format.js';
import { html, render } from '../utils/html.js';

export default function placeholderPage(element, { route, params, query }) {
  const user = session.user();
  const details = [...Object.entries(params), ...query].map(([key, value]) => `${key} = ${value}`);
  render(
    element,
    html`<main class="pa-container ${route.layout === 'public' ? 'pa-below-header' : ''}">
      <section class="pa-card">
        <h1 class="pa-title">${route.title}</h1>
        <p>Cette page n’est pas encore migrée. La version Angular reste la référence.</p>
        ${details.length ? html`<p data-params>Paramètres : ${details.join(', ')}</p>` : ''}
        ${user ? html`<p>Connecté : ${fullName(user)} (${user.role})</p>` : ''}
      </section>
    </main>`,
  );
}
