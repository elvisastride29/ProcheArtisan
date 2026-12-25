import { artisanApi } from '../../api/artisan.js';
import { publicApi } from '../../api/public.js';
import { auth } from '../../auth/auth.js';
import { session } from '../../auth/session.js';
import { googleButton } from '../../components/google-button.js';
import { on } from '../../utils/dom.js';
import { strengthBars, strengthLabel } from '../../utils/password.js';
import { fill, itemOf, list } from '../../utils/view.js';
import { allErrors } from './register-client.js';
import { publicView } from './view.js';

const STEPS = ['Votre compte', 'Votre activité', 'Vos services', 'Votre zone', 'Finalisation'];
const CITIES = ['Cotonou', 'Abomey-Calavi', 'Porto-Novo', 'Ouidah', 'Parakou'];
const DISTRICTS = {
  Cotonou: ['Haie Vive', 'Akpakpa', 'Cadjèhoun', 'Fidjrossè'],
  'Abomey-Calavi': ['Centre', 'Arconville'],
  'Porto-Novo': ['Centre', 'Djègan Daho'],
  Ouidah: ['Centre', 'Pahou'],
  Parakou: ['Centre', 'Titirou'],
};

export function formatPhone(raw) {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  return digits.startsWith('229') ? `+${digits}` : `+229${digits}`;
}

const experienceLabel = (years) => (years <= 3 ? '1 à 3 ans' : years <= 7 ? '4 à 7 ans' : years <= 12 ? '10 ans' : 'Plus de 15 ans');
const ignoreConflict = (error) => {
  if (error.status !== 409) throw error;
};

export default async function registerArtisanPage(element, { signal, navigate }) {
  await publicView(element, 'register-artisan', signal);
  // Les champs des cinq étapes restent dans le DOM : leurs valeurs sont conservées d'une étape à l'autre.
  const field = (name) => element.querySelector(`[name="${name}"]`);
  const value = (name) => field(name).value;
  const state = { step: 1, reached: 1, done: false, loading: false, error: '', showPassword: false, showConfirm: false, photo: null, preview: null };
  let categories = [];
  let services = [];
  const selected = new Set();
  const districts = new Set();
  let custom = [];

  const match = () => value('password').length > 0 && value('password') === value('password_confirmation');
  const valid = (...names) => names.every((name) => field(name).checkValidity() && value(name).trim() !== '');

  function show() {
    const { step } = state;
    const password = value('password');
    const description = value('description');
    fill(element, {
      step,
      'step-times-20': step * 20,
      'step-percent': `${step * 20}%`,
      error: state.error,
      done: state.done,
      ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`not-done-and-step-is-${n}`, !state.done && step === n])),
      strengthLabel: strengthLabel(password),
      ...strengthBars(password, { base: 'h-1 flex-1 rounded-full', empty: 'bg-surface-container-highest' }),
      'showPassword-text-password': state.showPassword ? 'text' : 'password',
      'showPassword-visibility_off-visibility': state.showPassword ? 'visibility_off' : 'visibility',
      'showConfirm-text-password': state.showConfirm ? 'text' : 'password',
      'showConfirm-visibility_off-visibility': state.showConfirm ? 'visibility_off' : 'visibility',
      passwordsMatch: match(),
      'activity.controls.description.value-or-.length': description.length,
      'catalogServices.length-is-0': !services.length,
      'customServices.length': custom.length,
      photo: Boolean(state.photo),
      'photo-Remplacer-Ajouter-une-photo': state.photo ? 'Remplacer' : 'Ajouter une photo',
      photoPreview: state.preview,
      'account.controls.first_name.value': value('first_name'),
      'account.controls.last_name.value': value('last_name'),
      'account.controls.phone.value': value('phone'),
      'account.controls.email.value': value('email'),
      'activity.controls.display_name.value': value('display_name'),
      categoryName: categories.find((c) => String(c.id) === value('category_id'))?.name ?? '',
      experienceLabel: experienceLabel(Number(value('years_of_experience'))),
      'zone.controls.city.value': value('city'),
      'districtList-.length-districtList-.join-Ville-entière': districts.size ? [...districts].join(', ') : 'Ville entière',
      'selectedServiceIds.size': selected.size,
      selectedServiceNames: services.filter((s) => selected.has(s.id)).map((s) => s.name).join(', '),
      loading: state.loading,
      'loading-Création-Créer-mon-compte-artisan': state.loading ? 'Création…' : 'Créer mon compte artisan',
    });
    list(element, 'Votre-compte-Votre-activité-Vos-services-Votre-zone-Finalisation', STEPS, (label, i) => {
      const n = i + 1;
      const pill = 'step-pill flex items-center gap-xs p-xs md:p-sm rounded-lg text-left transition-all';
      return {
        label,
        'index-plus-1': n,
        'stepClass-index-plus-1': `${pill} ${step === n ? 'bg-surface-container-low' : n <= state.reached ? 'bg-surface-container-low hover:bg-surface-container cursor-pointer' : 'bg-surface-container-lowest opacity-70'}`,
        'step-gt-index-plus-1-bg-primary-text-on-primary-step-is-index-plus-1-bg-primary-text-on-primary-font-semibold-bg-surface-container-highest-text-on-surface-variant':
          step > n ? 'bg-primary text-on-primary' : step === n ? 'bg-primary text-on-primary font-semibold' : 'bg-surface-container-highest text-on-surface-variant',
        'step-gt-index-plus-1': step > n,
        'step-is-index-plus-1': step === n,
      };
    });
  }

  function showServices() {
    list(element, 'catalogServices', services, (s) => ({ 's.name': s.name, 'selectedServiceIds.has-s.id': selected.has(s.id) }));
    list(element, 'customServices', custom, (name) => ({ name }));
    show();
  }

  function showDistricts() {
    list(element, 'districts', DISTRICTS[value('city')] ?? [], (d) => ({
      d,
      'selectedDistricts.has-d': districts.has(d),
      'selectedDistricts.has-d-bg-primary-text-on-primary-bg-surface-container-low': districts.has(d) ? 'bg-primary text-on-primary' : 'bg-surface-container-low',
    }));
    show();
  }

  async function loadServices() {
    const id = value('category_id');
    try {
      services = Number(id) ? await publicApi.services(id, { signal }) : [];
    } catch {
      services = [];
    }
    if (!signal.aborted && id === value('category_id')) showServices();
  }

  function go(step) {
    if (step < 1 || step > 5 || step > state.reached) return;
    state.error = '';
    state.step = step;
    show();
  }

  function advance(step, ok, message) {
    state.error = ok ? '' : message;
    if (ok) {
      state.reached = Math.max(state.reached, step);
      state.step = step;
    }
    show();
  }

  const next = {
    nextFromAccount: () =>
      advance(2, valid('first_name', 'last_name', 'email', 'password') && value('password').length >= 8 && match() && value('phone').replace(/\D/g, '').length === 8,
        'Complétez l’étape 1 : e-mail valide, téléphone WhatsApp à 8 chiffres et mots de passe identiques (8 caractères min.).'),
    nextFromActivity: () =>
      advance(3, valid('display_name', 'category_id', 'years_of_experience', 'description') && value('description').length >= 20,
        'Indiquez le nom professionnel, le métier, l’expérience et une description d’au moins 20 caractères.'),
    nextFromZone: () => advance(5, Boolean(value('city')), 'Choisissez votre ville principale.'),
  };

  async function submit() {
    if (state.loading) return;
    if (!field('accepted').checked) return advance(5, false, 'Veuillez accepter les conditions d’utilisation.');
    const categoryId = Number(value('category_id'));
    if (!categoryId) return advance(5, false, 'Choisissez un métier à l’étape 2.');
    state.loading = true;
    state.error = '';
    show();
    try {
      // Si une tentative précédente a déjà créé le compte, on reprend au profil au lieu de réinscrire.
      if (!session.token()) {
        await auth.registerArtisan({
          first_name: value('first_name'), last_name: value('last_name'), email: value('email'), phone: formatPhone(value('phone')),
          password: value('password'), password_confirmation: value('password_confirmation'),
        });
      }
      await artisanApi.createProfile(
        { category_id: categoryId, display_name: value('display_name'), description: value('description'), years_of_experience: Number(value('years_of_experience')), specialties: custom, contact_phone: formatPhone(value('phone')) },
        state.photo,
      ).catch(ignoreConflict);
      for (const id of selected) await artisanApi.addService(id).catch(ignoreConflict);
      const city = value('city');
      const zones = districts.size ? [...districts] : [null];
      for (const [index, district] of zones.entries()) await artisanApi.addLocation({ city, district, is_primary: index === 0 }).catch(ignoreConflict);
      state.done = true;
    } catch (error) {
      state.error = allErrors(error, 'Inscription impossible.');
      if (session.user()) state.error += ' Votre compte existe : terminez le profil depuis l’espace artisan.';
    }
    state.loading = false;
    show();
  }

  function setPhoto(file) {
    if (state.preview) URL.revokeObjectURL(state.preview);
    state.photo = file;
    state.preview = file ? URL.createObjectURL(file) : null;
    show();
  }

  function addCustom() {
    const input = field('customService');
    const name = input.value.trim();
    if (!name || custom.includes(name)) return;
    custom = [...custom, name];
    input.value = '';
    showServices();
  }

  const click = (action, handler) => on(element, 'click', `[data-on-click="${action}"]`, handler);
  const change = (action, handler) => on(element, 'change', `[data-on-change="${action}"]`, handler);
  element.querySelectorAll('form').forEach((form) => (form.noValidate = true));
  on(element, 'submit', 'form', (event, form) => {
    event.preventDefault();
    next[form.dataset.onSubmit]?.();
  });
  element.addEventListener('input', (event) => event.target.type !== 'file' && show());
  on(element, 'keydown', '[data-on-keyup-enter="addCustomService"]', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    addCustom();
  });
  click('goToStep-index-plus-1', (e, t) => go(STEPS.indexOf(itemOf(t)) + 1));
  for (const n of [1, 2, 3, 4]) click(`goToStep-${n}`, () => go(n));
  click('showPassword-not-showPassword', () => { state.showPassword = !state.showPassword; show(); });
  click('showConfirm-not-showConfirm', () => { state.showConfirm = !state.showConfirm; show(); });
  click('addCustomService', addCustom);
  click('removeCustomService-name', (e, t) => { custom = custom.filter((name) => name !== itemOf(t)); showServices(); });
  click('nextFromServices', () => advance(4, selected.size + custom.length > 0, 'Sélectionnez au moins un service du catalogue, ou ajoutez un service personnalisé.'));
  click('toggleDistrict-d', (e, t) => { const d = itemOf(t); if (!districts.delete(d)) districts.add(d); showDistricts(); });
  click('clearPhoto', () => { element.querySelector('[data-on-change="onPhoto-event"]').value = ''; setPhoto(null); });
  click('submit', submit);
  click('goDashboard', () => navigate('/artisan/dashboard'));
  change('onCategoryChange', () => { selected.clear(); loadServices(); });
  change('toggleService-s.id', (e, t) => { const { id } = itemOf(t); if (!selected.delete(id)) selected.add(id); show(); });
  change('onCityChange', () => { districts.clear(); showDistricts(); });
  change('onPhoto-event', (e, t) => setPhoto(t.files?.[0] ?? null));

  googleButton(element.querySelector('[data-google]'), { role: 'artisan', intent: 'register', label: 'S\'inscrire avec Google' });
  fill(element, { 2: 2, 5: 5, 10: 10, 16: 16, null: '' });
  list(element, 'cities', CITIES, (city) => ({ city }));
  field('city').value = 'Cotonou';
  field('years_of_experience').value = '5';
  showDistricts();
  showServices();

  publicApi.categories({ signal }).then((all) => {
    categories = all;
    list(element, 'categories', categories, (c) => ({ 'c.id': c.id, 'c.name': c.name }));
    if (categories[0]) field('category_id').value = categories[0].id;
    show();
    loadServices();
  }).catch((error) => {
    if (error.kind === 'abort') return;
    state.error = 'Catalogue indisponible. Réessayez plus tard.';
    show();
  });

  return () => state.preview && URL.revokeObjectURL(state.preview);
}
