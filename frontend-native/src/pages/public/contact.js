import { errorMessage } from '../../api/errors.js';
import { publicApi } from '../../api/public.js';
import { formValues, on } from '../../utils/dom.js';
import { fill } from '../../utils/view.js';
import { publicView } from './view.js';

export default async function contactPage(element, { signal }) {
  await publicView(element, 'contact', signal);
  const form = element.querySelector('form');
  const show = (state) => fill(element, state);
  show({ sent: false, sending: false, error: '', contactEmail: '' });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const values = formValues(form);
    if (!form.checkValidity() || !values.name || !values.subject || (values.message ?? '').length < 20) {
      show({ error: 'Complétez tous les champs (message de 20 caractères minimum).' });
      return;
    }
    show({ sending: true, error: '' });
    try {
      await publicApi.sendContact(values);
      form.reset();
      show({ sending: false, sent: true });
    } catch (error) {
      show({ sending: false, error: errorMessage(error, 'L’envoi a échoué. Réessayez dans un instant.') });
    }
  });
  form.noValidate = true;
  on(element, 'click', '[data-on-click="sendAnother"]', () => show({ sent: false, error: '' }));

  publicApi.publicSettings({ signal }).then(({ settings }) => {
    const email = settings?.['platform.contact_email'];
    if (typeof email === 'string') show({ contactEmail: email, 'mailto-plus-contactEmail': `mailto:${email}` });
  }).catch(() => {});
}
