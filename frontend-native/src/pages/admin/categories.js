import { adminApi } from '../../api/admin.js';
import { adminView, csvStamp, downloadCsv, filterable, matchesQuery } from './common.js';
import template from './views/categories.js';

export default function categoriesPage(element, { signal, navigate }) {
  const vm = { items: [], name: '', description: '', error: '', showForm: false, toastVisible: false, toastMessage: '' };
  filterable(vm, { q: '', statusFilter: '', sort: 'name-asc' });
  const view = adminView(element, template, vm, { signal, navigate });
  const reload = () => view.load(adminApi.categories({ signal }), (res) => { vm.items = res.categories; });

  Object.assign(vm, {
    filtered() {
      const list = vm.items.filter((c) => matchesQuery([c.name, c.slug, c.description], vm.q)
        && (vm.statusFilter !== 'active' || c.is_active !== false)
        && (vm.statusFilter !== 'inactive' || c.is_active === false));
      const byName = (a, b) => a.name.localeCompare(b.name, 'fr');
      const orders = { 'name-desc': (a, b) => byName(b, a), recent: (a, b) => b.id - a.id };
      return list.sort(orders[vm.sort] ?? byName);
    },
    paged: () => vm.pager.slice(vm.filtered()),
    activeCount: () => vm.items.filter((c) => c.is_active !== false).length,
    inactiveCount: () => vm.items.filter((c) => c.is_active === false).length,
    add() {
      if (!vm.name.trim()) return;
      view.run(async () => {
        await adminApi.createCategory({ name: vm.name.trim(), description: vm.description || null });
        Object.assign(vm, { name: '', description: '', showForm: false, error: '' });
        reload();
        view.toast('Catégorie créée avec succès');
      });
    },
    closeForm: () => Object.assign(vm, { showForm: false, error: '' }),
    toggle: (item) => view.run(async () => {
      await adminApi.updateCategory(item.id, { is_active: !item.is_active });
      reload();
    }),
    exportCsv() {
      downloadCsv(
        csvStamp('categories'),
        ['id', 'nom', 'slug', 'description', 'actif'],
        vm.filtered().map((c) => [c.id, c.name, c.slug, c.description, c.is_active !== false ? 'actif' : 'inactif']),
      );
    },
  });
  view.update();
  reload();
}
