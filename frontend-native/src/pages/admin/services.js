import { adminApi } from '../../api/admin.js';
import { adminView, csvStamp, downloadCsv, filterable, matchesQuery } from './common.js';
import template from './views/services.js';

export default function servicesPage(element, { signal, navigate }) {
  const vm = { items: [], categories: [], name: '', category_id: null, description: '', error: '', showForm: false, toastVisible: false, toastMessage: '' };
  filterable(vm, { q: '', categoryFilter: '', statusFilter: '', sort: 'name-asc' });
  const view = adminView(element, template, vm, { signal, navigate });
  const reload = () => view.load(adminApi.services({ signal }), (res) => { vm.items = res.services; });
  const categoryName = (id) => vm.categories.find((c) => c.id === id)?.name ?? '';

  Object.assign(vm, {
    categoryName,
    filtered() {
      const list = vm.items.filter((s) => matchesQuery([s.name, s.slug, s.description, categoryName(s.category_id)], vm.q)
        && (vm.categoryFilter === '' || s.category_id === Number(vm.categoryFilter))
        && (vm.statusFilter !== 'ACTIF' || s.is_active)
        && (vm.statusFilter !== 'INACTIF' || !s.is_active));
      const byName = (a, b) => a.name.localeCompare(b.name, 'fr');
      return list.sort(vm.sort === 'name-desc' ? (a, b) => byName(b, a) : byName);
    },
    paged: () => vm.pager.slice(vm.filtered()),
    activeCount: () => vm.items.filter((s) => s.is_active).length,
    inactiveCount: () => vm.items.filter((s) => !s.is_active).length,
    add() {
      if (!vm.name.trim() || !vm.category_id) {
        vm.error = 'Nom et catégorie obligatoires.';
        return;
      }
      view.run(async () => {
        await adminApi.createService({ name: vm.name.trim(), category_id: Number(vm.category_id), description: vm.description || null });
        Object.assign(vm, { name: '', description: '', showForm: false, error: '' });
        reload();
        view.toast('Service ajouté au catalogue.');
      });
    },
    toggle: (item) => view.run(async () => {
      await adminApi.updateService(item.id, { is_active: !item.is_active });
      reload();
    }),
    clearCache() {
      vm.resetFilters();
      reload();
      view.toast('Cache vidé. Catalogue rechargé.');
    },
    showInactive() {
      vm.statusFilter = 'INACTIF';
      vm.pager.resetPage();
    },
    exportCsv() {
      downloadCsv(
        csvStamp('services'),
        ['id', 'nom', 'slug', 'categorie', 'description', 'actif'],
        vm.filtered().map((s) => [s.id, s.name, s.slug, categoryName(s.category_id), s.description, s.is_active ? 'actif' : 'inactif']),
      );
    },
  });
  view.update();
  view.load(adminApi.categories({ signal }), (res) => { vm.categories = res.categories; });
  reload();
}
