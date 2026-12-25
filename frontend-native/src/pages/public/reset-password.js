import { errorMessage } from '../../api/errors.js';
import { auth } from '../../auth/auth.js';
import { on } from '../../utils/dom.js';
import { strengthBars, strengthLabel } from '../../utils/password.js';
import { fill } from '../../utils/view.js';
import { publicView } from './view.js';

export default async function resetPasswordPage(element, { signal, query }) {
  await publicView(element, 'reset-password', signal);
  const form = element.querySelector('form');
  const token = query.get('token') ?? '';
  const email = query.get('email') ?? '';
  const visible = { password: false, password_confirmation: false };
  let view = token && email ? 'form' : 'expired';
  let loading = false;
  let error = '';

  function show() {
    const password = form.elements.password.value;
    const confirmation = form.elements.password_confirmation.value;
    const match = password.length > 0 && password === confirmation;
    fill(element, {
      'view-is-form': view === 'form',
      'view-is-success': view === 'success',
      error,
      strengthLabel: strengthLabel(password),
      ...strengthBars(password, { base: 'h-1 flex-1 rounded-full', empty: 'bg-slate-200', strong: 'bg-emerald-500' }),
      'showPassword-text-password': visible.password ? 'text' : 'password',
      'showPassword-visibility_off-visibility': visible.password ? 'visibility_off' : 'visibility',
      'showConfirm-text-password': visible.password_confirmation ? 'text' : 'password',
      'showConfirm-visibility_off-visibility': visible.password_confirmation ? 'visibility_off' : 'visibility',
      'form.controls.password_confirmation.value': Boolean(confirmation),
      passwordsMatch: match,
      'loading-or-form.invalid-or-not-passwordsMatch': loading || password.length < 8 || !match,
      'loading-Enregistrement-Réinitialiser-mon-mot-de-passe': loading ? 'Enregistrement…' : 'Réinitialiser mon mot de passe',
    });
  }

  on(element, 'click', '[data-on-click="showPassword-not-showPassword"]', () => {
    visible.password = !visible.password;
    show();
  });
  on(element, 'click', '[data-on-click="showConfirm-not-showConfirm"]', () => {
    visible.password_confirmation = !visible.password_confirmation;
    show();
  });
  form.noValidate = true;
  form.addEventListener('input', show);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const password = form.elements.password.value;
    const password_confirmation = form.elements.password_confirmation.value;
    if (password.length < 8 || password !== password_confirmation) {
      error = 'Vérifiez le mot de passe et sa confirmation.';
      return show();
    }
    loading = true;
    error = '';
    show();
    try {
      await auth.resetPassword({ email, token, password, password_confirmation });
      view = 'success';
    } catch (failure) {
      if (failure.errors?.token) view = 'expired';
      else error = errorMessage(failure, 'Réinitialisation impossible.');
    }
    loading = false;
    show();
  });
  show();

  if (view === 'form') {
    try {
      const { valid } = await auth.validateResetToken(email, token);
      if (!valid) view = 'expired';
    } catch (failure) {
      if (failure.kind === 'abort') return;
      view = 'expired';
    }
    show();
  }
}
