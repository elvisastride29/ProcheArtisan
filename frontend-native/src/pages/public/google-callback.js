import { auth } from '../../auth/auth.js';
import { homeFor } from '../../auth/guards.js';
import { logo } from '../../components/logo.js';
import { html, render } from '../../utils/html.js';

export default async function googleCallbackPage(element, { query, navigate, signal }) {
  const show = (error) =>
    render(
      element,
      html`<main class="min-h-screen flex items-center justify-center bg-surface p-lg">
        <div class="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-sm p-xl text-center space-y-md">
          ${logo({ compact: true, svgClass: 'h-12 w-12 rounded-xl mx-auto block' })}
          ${error
            ? html`<h1 class="font-headline-sm text-on-surface font-bold">Connexion Google interrompue</h1>
                <p class="font-body-sm text-error">${error}</p>
                <a class="inline-flex h-11 px-lg items-center rounded-lg bg-primary text-on-primary font-label-md font-semibold" href="/login">Retour à la connexion</a>`
            : html`<h1 class="font-headline-sm text-on-surface font-bold">Connexion en cours…</h1>
                <p class="font-body-sm text-secondary">Nous finalisons votre accès ProcheArtisan.</p>`}
        </div>
      </main>`,
    );

  // Seul le code d'échange à usage unique est accepté (l'ancien ?token= n'est pas repris).
  if (query.get('error')) return show(query.get('error'));
  const exchange = query.get('exchange');
  if (!exchange) return show('Réponse Google incomplète. Réessayez.');
  show();
  try {
    const { user } = await auth.exchangeGoogleCode(exchange);
    if (!signal.aborted) navigate(homeFor(user), { replace: true });
  } catch {
    show('Impossible de récupérer votre session. Réessayez.');
  }
}
