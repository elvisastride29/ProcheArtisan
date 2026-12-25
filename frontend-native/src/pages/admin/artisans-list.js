// Logique commune aux trois listes d'artisans (ArtisansListBase côté Angular).
import { adminApi } from '../../api/admin.js';
import { adminView, csvStamp, downloadCsv, filterable, initials, matchesQuery, uniqueSorted, verificationLabel } from './common.js';

export function artisansList(element, template, status, { query, signal, navigate }) {
  const vm = { items: [], stats: null, status, error: '', selected: new Set(), previewUrl: null, previewTitle: '' };
  filterable(vm, { q: '', statusFilter: '', categoryFilter: '', cityFilter: '', completenessFilter: '', ifuFilter: '', sort: 'recent' });
  vm.q = query?.get('q') || '';
  const view = adminView(element, template, vm, { signal, navigate });

  const reload = () => view.load(
    status === 'pending' ? adminApi.pendingArtisans({ signal }) : adminApi.artisans(status, { signal }),
    (res) => {
      vm.items = res.artisans;
      vm.selected.clear();
    },
  );
  const act = (request) => view.run(async () => {
    await request();
    reload();
  });

  Object.assign(vm, {
    label: verificationLabel,
    categoryOptions: () => uniqueSorted(vm.items.map((a) => a.category?.name)),
    cityOptions: () => uniqueSorted(vm.items.flatMap((a) => (a.locations || []).map((l) => l.city))),
    city(a) {
      const location = a.locations?.find((l) => l.is_primary) ?? a.locations?.[0];
      return location ? [location.city, location.district].filter(Boolean).join(' · ') : '—';
    },
    filtered() {
      const complete = (a) => Boolean(a.completeness?.is_ready_for_validation);
      const list = vm.items.filter((a) =>
        matchesQuery([a.display_name, a.user?.email, a.user?.phone, a.contact_phone, a.category?.name, a.user?.first_name, a.user?.last_name, vm.city(a)], vm.q)
        && (!vm.statusFilter || a.verification_status === vm.statusFilter)
        && (!vm.categoryFilter || a.category?.name === vm.categoryFilter)
        && (!vm.cityFilter || vm.city(a).toLowerCase().includes(vm.cityFilter.toLowerCase()))
        && (vm.completenessFilter !== 'complet' || complete(a))
        && (vm.completenessFilter !== 'incomplet' || !complete(a))
        && (vm.ifuFilter !== 'verified' || a.verification_status === 'verified')
        && (vm.ifuFilter !== 'unverified' || a.verification_status !== 'verified'));
      const orders = {
        name_asc: (a, b) => a.display_name.localeCompare(b.display_name, 'fr'),
        name_desc: (a, b) => b.display_name.localeCompare(a.display_name, 'fr'),
        rating: (a, b) => Number(b.rating_average) - Number(a.rating_average),
        oldest: (a, b) => a.id - b.id,
      };
      return list.sort(orders[vm.sort] ?? ((a, b) => b.id - a.id));
    },
    paged: () => vm.pager.slice(vm.filtered()),
    verifiedShare() {
      const total = vm.stats?.artisans_total || 0;
      return total ? (((vm.stats?.artisans_verified || 0) / total) * 100).toFixed(1) : '0';
    },
    filterVerified() {
      vm.statusFilter = 'verified';
      vm.pager.resetPage();
    },
    clearStatus() {
      vm.statusFilter = '';
      vm.pager.resetPage();
    },
    initialsOf: (a) => initials(a.user?.first_name, a.user?.last_name, a.display_name.slice(0, 2).toUpperCase()),
    isSelected: (id) => vm.selected.has(id),
    toggle: (id, checked) => (checked ? vm.selected.add(id) : vm.selected.delete(id)),
    toggleAll: (checked) => vm.paged().forEach((a) => vm.toggle(a.id, checked)),
    allOnPageSelected() {
      const rows = vm.paged();
      return rows.length > 0 && rows.every((a) => vm.selected.has(a.id));
    },
    clearSelection: () => vm.selected.clear(),
    exportCsv() {
      const source = vm.selected.size ? vm.filtered().filter((a) => vm.selected.has(a.id)) : vm.filtered();
      downloadCsv(
        csvStamp('artisans'),
        ['id', 'nom', 'email', 'telephone', 'categorie', 'ville', 'statut', 'note', 'avis'],
        source.map((a) => [a.id, a.display_name, a.user?.email, a.contact_phone || a.user?.phone, a.category?.name, vm.city(a), verificationLabel(a.verification_status), a.rating_average, a.reviews_count]),
      );
    },
    openPreview(url, title) {
      if (url) Object.assign(vm, { previewUrl: url, previewTitle: title });
    },
    closePreview: () => Object.assign(vm, { previewUrl: null, previewTitle: '' }),
    isOnline: (a) => Boolean(a.user?.is_online),
    presenceLabel: (a) => a.user?.presence_label || 'Hors ligne',
    verify: (a) => act(() => adminApi.verifyArtisan(a.id)),
    reject: (a) => act(() => adminApi.rejectArtisan(a.id)),
    restore: (a) => act(() => adminApi.restoreArtisan(a.id)),
    suspendSelected: () => [...vm.selected].forEach((id) => act(() => adminApi.suspendArtisan(id))),
  });
  view.update();
  view.load(adminApi.stats({ signal }), (res) => { vm.stats = res.stats; });
  reload();

  // La recherche de l'en-tête ne change que « ?q= » : on met la liste à jour sans la recharger.
  return {
    update(next) {
      const q = next?.get('q');
      if (q) {
        vm.q = q;
        vm.pager.resetPage();
        view.update();
      }
    },
  };
}
