import { errorMessage } from '../../api/errors.js';
import { auth } from '../../auth/auth.js';
import { afterLoginUrl } from '../../auth/guards.js';
import { googleButton } from '../../components/google-button.js';
import { on } from '../../utils/dom.js';
import { fill } from '../../utils/view.js';
import { publicView } from './view.js';

export default async function loginPage(element, { signal, navigate, query }) {
  await publicView(element, 'login', signal);
  const form = element.querySelector('form');
  let tab = query.get('tab') === 'artisan' ? 'artisan' : 'client';
  let showPassword = false;
  let loading = false;
  const tabClass = (which) =>
    `flex items-center justify-center gap-2 py-2.5 px-3 rounded-md font-label-md text-label-md transition-all duration-200 ${tab === which ? 'bg-white text-primary shadow-sm font-semibold' : 'text-secondary hover:text-on-surface'}`;

  function show(extra) {
    fill(element, {
      'tabClass-client': tabClass('client'),
      'tabClass-artisan': tabClass('artisan'),
      'tab-is-client': tab === 'client',
      'tab-is-artisan': tab === 'artisan',
      'tab-is-client-Adresse-e-mail-ou-numéro-de-téléphone-E-mail-professionnel': tab === 'client' ? 'Adresse e-mail ou numéro de téléphone' : 'E-mail professionnel',
      'showPassword-text-password': showPassword ? 'text' : 'password',
      'showPassword-visibility_off-visibility': showPassword ? 'visibility_off' : 'visibility',
      'form.invalid-or-loading': loading || !form.checkValidity(),
      ...extra,
    });
  }
  const google = () => googleButton(element.querySelector('[data-google]'), { role: tab, intent: 'login', label: tab === 'artisan' ? 'Connexion artisan avec Google' : 'Connexion client avec Google' });
  const select = (next) => {
    tab = next;
    google();
    show();
  };

  on(element, 'click', '[data-on-click="tab-client"]', () => select('client'));
  on(element, 'click', '[data-on-click="tab-artisan"]', () => select('artisan'));
  on(element, 'click', '[data-on-click="showPassword-not-showPassword"]', () => {
    showPassword = !showPassword;
    show();
  });
  form.addEventListener('input', () => show());
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (loading) return;
    loading = true;
    show({ error: '' });
    try {
      const { user } = await auth.login(form.elements.email.value, form.elements.password.value);
      navigate(afterLoginUrl(user, query.get('redirect')), { replace: true });
    } catch (error) {
      loading = false;
      show({ error: errorMessage(error, 'Identifiants incorrects.') });
    }
  });

  google();
  show({ error: '' });
}
