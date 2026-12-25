import { errorMessage } from '../../api/errors.js';
import { auth } from '../../auth/auth.js';
import { homeFor } from '../../auth/guards.js';
import { googleButton } from '../../components/google-button.js';
import { formValues, on } from '../../utils/dom.js';
import { strengthBars, strengthLabel } from '../../utils/password.js';
import { fill } from '../../utils/view.js';
import { publicView } from './view.js';

export const allErrors = (error, fallback) => (error.errors ? Object.values(error.errors).flat().join(' ') : errorMessage(error, fallback));

export default async function registerClientPage(element, { signal, navigate }) {
  await publicView(element, 'register-client', signal);
  const form = element.querySelector('form');
  let showPassword = false;
  let loading = false;
  let error = '';
  const match = () => form.elements.password.value.length > 0 && form.elements.password.value === form.elements.password_confirmation.value;

  function show() {
    const password = form.elements.password.value;
    fill(element, {
      error,
      strengthLabel: strengthLabel(password),
      ...strengthBars(password, { base: 'h-full w-full', empty: 'bg-outline/40' }),
      passwordsMatch: match(),
      'showPassword-text-password': showPassword ? 'text' : 'password',
      'showPassword-visibility_off-visibility': showPassword ? 'visibility_off' : 'visibility',
      'form.invalid-or-loading': loading || !form.checkValidity(),
    });
  }

  on(element, 'click', '[data-on-click="showPassword-not-showPassword"]', () => {
    showPassword = !showPassword;
    show();
  });
  form.addEventListener('input', show);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (loading) return;
    if (!form.checkValidity() || !match() || form.elements.password.value.length < 8) {
      error = 'Complétez tous les champs obligatoires, avec deux mots de passe identiques (8 caractères min.).';
      return show();
    }
    const { accepted, ...payload } = formValues(form);
    payload.phone ??= '';
    loading = true;
    error = '';
    show();
    try {
      const { user } = await auth.registerClient(payload);
      navigate(homeFor(user), { replace: true });
    } catch (failure) {
      loading = false;
      error = allErrors(failure, 'Inscription impossible.');
      show();
    }
  });
  googleButton(element.querySelector('[data-google]'), { role: 'client', intent: 'register', label: 'S\'inscrire avec Google' });
  show();
}
