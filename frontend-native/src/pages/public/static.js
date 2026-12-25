import { fill } from '../../utils/view.js';
import { faq } from './faq.js';
import { publicView } from './view.js';

/** Les textes juridiques se modifient dans templates/privacy.html et templates/terms.html. */
const LEGAL_UPDATED_AT = '13 septembre 2026';

const simple = (name, setup) => async (element, { signal }) => {
  await publicView(element, name, signal);
  setup?.(element);
};
const legal = (element) => fill(element, { updatedAt: LEGAL_UPDATED_AT });

export const become = simple('become');
export const about = simple('about');
export const how = simple('how', faq);
export const privacy = simple('privacy', legal);
export const terms = simple('terms', legal);
export const registerChoice = simple('register-choice');
