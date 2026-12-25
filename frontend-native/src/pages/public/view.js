import { logo } from '../../components/logo.js';
import { render } from '../../utils/html.js';
import { reveal } from '../../utils/reveal.js';
import { loadTemplate } from '../../utils/view.js';

/** Charge un gabarit public (fichier du projet, jamais une donnée) et prépare logos et animations. */
export async function publicView(element, name, signal) {
  element.innerHTML = await loadTemplate(new URL(`./templates/${name}.html`, import.meta.url), signal);
  // Comme Angular : la validation est faite par la page, pas par le navigateur.
  for (const form of element.querySelectorAll('form')) form.noValidate = true;
  for (const slot of element.querySelectorAll('[data-logo]')) {
    render(slot, logo({ compact: 'compact' in slot.dataset, inverse: 'inverse' in slot.dataset, svgClass: slot.dataset.class || undefined }));
  }
  reveal(element, signal);
}
