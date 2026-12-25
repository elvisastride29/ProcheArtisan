import { artisanApi } from '../../api/artisan.js';
import { errorMessage } from '../../api/errors.js';
import { publicApi } from '../../api/public.js';
import { artisanView, completeness, initials, mainLocation, previewer } from './common.js';
import template from './views/profile.js';

const VERIFICATION = { pending: 'En attente', verified: 'Vérifié', rejected: 'Refusé', suspended: 'Suspendu' };

export default function profilePage(element, { signal, navigate }) {
  const vm = {
    profile: null, categories: [], display_name: '', category_id: null, description: '', years_of_experience: null, specialties: '',
    contact_phone: '', photo: null, photoPreview: null, cipPhoto: null, cipPreview: null, error: '', saved: '', loading: false,
  };
  const view = artisanView(element, template, vm, { signal, navigate });
  const preview = previewer(signal);

  function showImages() {
    vm.photo = null;
    vm.cipPhoto = null;
    vm.photoPreview = vm.profile?.photo_url ?? null;
    vm.cipPreview = vm.profile?.cip_photo_url ?? null;
  }

  async function save() {
    vm.error = '';
    vm.saved = '';
    if (!vm.display_name.trim()) {
      vm.error = 'Le nom d’affichage est obligatoire.';
      return;
    }
    if (!vm.profile && !vm.category_id) {
      vm.error = 'Choisissez une catégorie d’activité.';
      return;
    }
    const fields = {
      display_name: vm.display_name.trim(),
      description: vm.description || null,
      years_of_experience: vm.years_of_experience === '' ? null : vm.years_of_experience,
      specialties: vm.specialties.split(',').map((item) => item.trim()).filter(Boolean),
      contact_phone: vm.contact_phone || null,
    };
    if (vm.category_id) fields.category_id = Number(vm.category_id);
    vm.loading = true;
    view.update();
    try {
      const send = vm.profile ? artisanApi.updateProfile : artisanApi.createProfile;
      vm.profile = (await send(fields, vm.photo, vm.cipPhoto)).profile;
      showImages();
      vm.saved = 'Profil enregistré.';
    } catch (error) {
      vm.error = errorMessage(error);
    }
    vm.loading = false;
    view.update();
  }

  function pick(event, file, shown) {
    vm[file] = event.target.files?.[0] ?? null;
    if (vm[file]) vm[shown] = preview(vm[file]);
  }

  Object.assign(vm, {
    save,
    onPhoto: (event) => pick(event, 'photo', 'photoPreview'),
    onCipPhoto: (event) => pick(event, 'cipPhoto', 'cipPreview'),
    clearPhoto() {
      vm.photo = null;
      vm.photoPreview = vm.profile?.photo_url ?? null;
    },
    clearCipPhoto() {
      vm.cipPhoto = null;
      vm.cipPreview = vm.profile?.cip_photo_url ?? null;
    },
    initialsOf: () => initials(vm.display_name || vm.profile?.display_name),
    completenessPct: () => completeness(vm.profile),
    remainingCount: () => Math.max(0, 10 - Math.round(completeness(vm.profile) / 10)),
    verificationLabel: () => VERIFICATION[vm.profile?.verification_status] ?? 'Incomplet',
    cityLabel() {
      const location = mainLocation(vm.profile);
      return location ? [location.city, location.district].filter(Boolean).join(', ') : '';
    },
  });
  view.update();

  view.load(publicApi.categories({ signal }), (categories) => { vm.categories = categories; });
  view.load(artisanApi.profile({ signal }), ({ profile }) => {
    vm.profile = profile;
    if (!profile) return;
    Object.assign(vm, {
      display_name: profile.display_name,
      category_id: profile.category?.id ?? null,
      description: profile.description ?? '',
      years_of_experience: profile.years_of_experience,
      specialties: (profile.specialties ?? []).join(', '),
      contact_phone: profile.contact_phone ?? '',
    });
    showImages();
  });
}
