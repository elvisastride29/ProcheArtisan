import { artisanApi } from '../../api/artisan.js';
import { errorMessage } from '../../api/errors.js';
import { artisanView, quotaReached, toaster } from './common.js';
import template from './views/locations.js';

const CITIES = ['Abomey-Calavi', 'Cotonou', 'Porto-Novo', 'Ouidah', 'Sèmè-Kpodji', 'Parakou', 'Bohicon'];

export default function locationsPage(element, { signal, navigate }) {
  const vm = { items: [], city: '', district: '', is_primary: false, showAdd: false, editing: null, q: '', cityFilter: '', error: '', toast: '', quota: null, cities: CITIES };
  const view = artisanView(element, template, vm, { signal, navigate });
  const showToast = toaster(vm, view, signal);

  function reload() {
    view.load(artisanApi.locations({ signal }), (res) => { vm.items = res.locations; }, (error) => { vm.error = errorMessage(error); });
    view.load(artisanApi.currentSubscription({ signal }), (res) => { vm.quota = res.usage?.locations ?? null; });
  }

  function fillForm(item) {
    Object.assign(vm, { editing: item, city: item?.city ?? '', district: item?.district ?? '', is_primary: item ? item.is_primary : vm.items.length === 0, error: '', showAdd: true });
  }

  const primary = () => vm.items.find((location) => location.is_primary) ?? vm.items[0] ?? null;
  const closeModal = () => Object.assign(vm, { showAdd: false, editing: null, city: '', district: '', is_primary: false, error: '' });
  const change = (action, message) => view.run(async () => {
    await action();
    showToast(message);
    reload();
  });

  Object.assign(vm, {
    primary,
    closeModal,
    atLimit: () => quotaReached(vm.items.length, vm.quota?.max),
    filtered() {
      const needle = vm.q.trim().toLowerCase();
      return vm.items.filter((l) => (!vm.cityFilter || l.city === vm.cityFilter) && (!needle || [l.city, l.district].filter(Boolean).join(' ').toLowerCase().includes(needle)));
    },
    cityCount: (city) => vm.items.filter((l) => l.city === city).length,
    communes: () => [...new Set(vm.items.map((l) => l.city).filter(Boolean))],
    modalTitle: () => (vm.editing ? 'Modifier la zone' : 'Ajouter une zone'),
    modalSubtitle: () => (vm.editing ? 'Mettez à jour les informations de cette zone d’intervention' : 'Définissez vos nouvelles coordonnées d’intervention'),
    submitLabel: () => (vm.editing ? 'Enregistrer les modifications' : 'Enregistrer la zone'),
    openAdd() {
      if (vm.atLimit()) vm.error = 'Votre formule Gratuite autorise une seule zone. Passez en Premium pour en ajouter d’autres.';
      else fillForm(null);
    },
    openEdit(item = primary()) {
      if (item) fillForm(item);
      else vm.openAdd();
    },
    save() {
      if (!vm.city.trim()) {
        vm.error = 'La ville est obligatoire.';
        return;
      }
      const payload = { city: vm.city.trim(), district: vm.district.trim() || null, is_primary: vm.is_primary || vm.items.length === 0 };
      const { editing } = vm;
      change(async () => {
        if (editing) await artisanApi.updateLocation(editing.id, payload);
        else await artisanApi.addLocation(payload);
        closeModal();
      }, editing ? 'Zone mise à jour avec succès' : 'Zone ajoutée avec succès');
    },
    add: () => vm.save(),
    makePrimary: (item) => change(() => artisanApi.updateLocation(item.id, { is_primary: true }), 'Zone principale mise à jour'),
    remove: (item) => change(() => artisanApi.deleteLocation(item.id), 'Zone supprimée'),
  });
  view.update();
  reload();
}
