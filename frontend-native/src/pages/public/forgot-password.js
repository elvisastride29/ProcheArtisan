import { errorMessage } from '../../api/errors.js';
import { auth } from '../../auth/auth.js';
import { on } from '../../utils/dom.js';
import { fill } from '../../utils/view.js';
import { publicView } from './view.js';

export default async function forgotPasswordPage(element, { signal }) {
  await publicView(element, 'forgot-password', signal);
  const form = element.querySelector('form');
  let email = '';
  const show = (state) => fill(element, state);
  const busy = (loading) => ({ loading, 'loading-Envoi-Envoyer-le-lien': loading ? 'Envoi…' : 'Envoyer le lien' });

  async function send(address) {
    show({ ...busy(true), error: '' });
    try {
      await auth.forgotPassword(address);
      email = address;
      show({ ...busy(false), 'not-sent': false, emailSent: email });
    } catch (error) {
      const message = error.status === 429 ? 'Veuillez patienter une minute avant de renvoyer un e-mail.' : errorMessage(error, 'Envoi impossible. Réessayez.');
      show({ ...busy(false), error: message });
    }
  }

  form.noValidate = true;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity() || !form.elements.email.value) return show({ error: 'Veuillez saisir une adresse e-mail valide.' });
    send(form.elements.email.value);
  });
  on(element, 'click', '[data-on-click="resend"]', () => send(email));
  on(element, 'click', '[data-on-click="editEmail"]', () => show({ 'not-sent': true, error: '' }));
  show({ 'not-sent': true, error: '', ...busy(false) });
}
