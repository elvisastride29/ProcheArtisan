import { artisanApi } from '../../api/artisan.js';
import { errorMessage } from '../../api/errors.js';
import { artisanView, quotaReached, toaster } from './common.js';
import template from './views/achievements.js';

const emptyForm = () => ({ title: '', description: '', service_id: null, completed_on: '', image: null, publishNow: true });
const published = (item) => item.publication_status === 'published';

export default function achievementsPage(element, { signal, navigate }) {
  const vm = { items: [], offers: [], ...emptyForm(), showAdd: false, pendingDelete: null, q: '', statusFilter: 'all', categoryFilter: '', sortBy: 'recent', toast: '', error: '', quota: null };
  const view = artisanView(element, template, vm, { signal, navigate });
  const showToast = toaster(vm, view, signal);
  const reload = () => view.load(artisanApi.achievements({ signal }), (res) => { vm.items = res.achievements; }, (error) => { vm.error = errorMessage(error); });
  const time = (item) => new Date(item.completed_on || 0).getTime();

  Object.assign(vm, {
    filtered() {
      const needle = vm.q.trim().toLowerCase();
      const rows = vm.items.filter((a) => {
        if ((vm.statusFilter === 'published' && !published(a)) || (vm.statusFilter === 'draft' && published(a))) return false;
        if (vm.categoryFilter && (a.service?.name ?? '') !== vm.categoryFilter) return false;
        return !needle || [a.title, a.description, a.service?.name].filter(Boolean).join(' ').toLowerCase().includes(needle);
      });
      return rows.sort((a, b) => {
        if (vm.sortBy === 'alpha') return a.title.localeCompare(b.title, 'fr');
        return vm.sortBy === 'ancien' ? time(a) - time(b) : time(b) - time(a);
      });
    },
    categories: () => [...new Set(vm.items.map((a) => a.service?.name).filter(Boolean))],
    atLimit: () => quotaReached(vm.items.length, vm.quota?.max),
    openAdd() {
      if (vm.atLimit()) vm.error = 'Quota de réalisations atteint. Passez en Premium pour une galerie de 30 chantiers HD.';
      else vm.showAdd = true;
    },
    setStatus(value) {
      vm.statusFilter = value;
    },
    statusTabClass: (value) => (vm.statusFilter === value
      ? 'px-sm py-1.5 rounded-md bg-surface-container-lowest font-semibold text-on-surface shadow-sm cursor-pointer'
      : 'px-sm py-1.5 rounded-md text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer'),
    publishedCount: () => vm.items.filter(published).length,
    draftCount: () => vm.items.filter((a) => !published(a)).length,
    onImage(event) {
      vm.image = event.target.files?.[0] ?? null;
    },
    add() {
      if (!vm.title.trim() || !vm.image) {
        vm.error = 'Titre et photo sont obligatoires.';
        return;
      }
      view.run(async () => {
        await artisanApi.createAchievement(
          { title: vm.title.trim(), description: vm.description || null, service_id: vm.service_id, completed_on: vm.completed_on || null, publication_status: vm.publishNow ? 'published' : 'draft' },
          vm.image,
        );
        Object.assign(vm, emptyForm(), { showAdd: false, error: '' });
        showToast('Réalisation ajoutée avec succès');
        reload();
      });
    },
    confirmDelete(item) {
      vm.pendingDelete = item;
    },
    remove() {
      if (!vm.pendingDelete) return;
      view.run(async () => {
        await artisanApi.deleteAchievement(vm.pendingDelete.id);
        vm.pendingDelete = null;
        reload();
      });
    },
  });
  view.update();
  reload();
  view.load(artisanApi.currentSubscription({ signal }), (res) => { vm.quota = res.usage?.achievements ?? null; });
  view.load(artisanApi.services({ signal }), (res) => { vm.offers = res.services; });
}
