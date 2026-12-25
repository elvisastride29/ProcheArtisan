import { clientApi } from '../../api/client-space.js';
import { errorMessage } from '../../api/errors.js';
import { publicApi } from '../../api/public.js';
import { voiceRecorder } from '../../components/voice-recorder.js';
import { clientView } from './common.js';
import template from './views/new-request.js';

const emptyForm = () => ({ category_id: '', service_id: '', title: '', description: '', city: '', district: '', preferred_date: '', preferred_time: '' });

export default function newRequestPage(element, { signal, navigate, query }) {
  const vm = { artisan: null, categories: [], services: [], created: null, error: '', loading: false, catalogLoading: false, artisanLoading: false, voiceFile: null, photos: [], previews: [], form: emptyForm() };
  const view = clientView(element, template, vm, {
    signal,
    navigate,
    slots: {
      recorder: (node, childSignal) => voiceRecorder(node, { signal: childSignal, onFile: (file) => { vm.voiceFile = file; } }),
    },
  });

  const revoke = () => vm.previews.forEach((item) => URL.revokeObjectURL(item.url));
  function syncPreviews() {
    revoke();
    vm.previews = vm.photos.map((file) => ({ name: file.name, url: URL.createObjectURL(file) }));
  }

  async function submit() {
    const { form } = vm;
    if (!form.service_id || !form.title.trim() || !form.city.trim()) {
      vm.error = 'Complétez les champs obligatoires.';
      return;
    }
    if (!form.description.trim() && !vm.voiceFile) {
      vm.error = 'Ajoutez une description écrite, un message vocal, ou les deux.';
      return;
    }
    if (!vm.artisan && !form.description.trim()) {
      vm.error = 'Décrivez votre besoin pour publier une demande ouverte.';
      return;
    }
    vm.loading = true;
    vm.error = '';
    view.update();
    try {
      const { category_id: _, ...fields } = form;
      const res = await clientApi.createRequest({ ...fields, artisan_profile_id: vm.artisan?.id, service_id: Number(form.service_id), title: form.title.trim(), voice: vm.voiceFile, photos: vm.photos });
      vm.created = res.request;
    } catch (error) {
      vm.error = errorMessage(error);
    }
    vm.loading = false;
    view.update();
  }

  Object.defineProperty(vm, 'isDirect', { get: () => !!vm.artisan });
  Object.assign(vm, {
    submit,
    async onCategoryChange() {
      const id = Number(vm.form.category_id);
      vm.services = [];
      vm.form.service_id = '';
      if (!id) return;
      try {
        const services = await publicApi.services(id, { signal });
        if (Number(vm.form.category_id) !== id) return;
        vm.services = services.filter((service) => service.is_active);
      } catch (error) {
        if (error.kind === 'abort') return;
        vm.error = 'Impossible de charger les services de ce métier.';
      }
      view.update();
    },
    onPhotos(event) {
      vm.photos = [...vm.photos, ...event.target.files].slice(0, 5);
      event.target.value = '';
      syncPreviews();
    },
    removePhoto(name) {
      vm.photos = vm.photos.filter((file) => file.name !== name);
      syncPreviews();
    },
    selectedServiceName() {
      const id = String(vm.form.service_id);
      const service = vm.artisan ? vm.artisan.services?.find((s) => String(s.service.id) === id)?.service : vm.services.find((s) => String(s.id) === id);
      return service?.name ?? '—';
    },
    selectedCategoryName() {
      if (vm.artisan) return vm.artisan.category?.name ?? '—';
      return vm.categories.find((c) => String(c.id) === String(vm.form.category_id))?.name ?? '—';
    },
    resetForm() {
      Object.assign(vm, { created: null, photos: [], voiceFile: null, form: emptyForm() });
      syncPreviews();
    },
  });
  signal.addEventListener('abort', revoke, { once: true });

  const artisanId = Number(query.get('artisan'));
  if (artisanId) {
    vm.artisanLoading = true;
    publicApi.artisan(artisanId, { signal }).then(({ artisan }) => {
      vm.artisan = artisan;
      vm.form.city = artisan.primary_location?.city ?? '';
      vm.form.district = artisan.primary_location?.district ?? '';
      const first = artisan.services?.find((s) => s.is_active)?.service?.id;
      if (first) vm.form.service_id = String(first);
    }).catch((error) => { if (error.kind !== 'abort') vm.error = 'Artisan introuvable.'; }).finally(() => {
      vm.artisanLoading = false;
      view.update();
    });
  } else {
    vm.catalogLoading = true;
    publicApi.categories({ signal }).then((categories) => {
      vm.categories = categories.filter((c) => c.is_active !== false);
    }).catch((error) => { if (error.kind !== 'abort') vm.error = 'Impossible de charger les métiers.'; }).finally(() => {
      vm.catalogLoading = false;
      view.update();
    });
  }
  view.update();
}
