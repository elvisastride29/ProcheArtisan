import { adminApi } from '../../api/admin.js';
import { adminView, initials, requestStatusLabel, verificationLabel } from './common.js';
import template from './views/artisan-detail.js';

export default function artisanDetailPage(element, { params, signal, navigate }) {
  const id = Number(params.id);
  const vm = { item: null, requests: [], reviews: [], subscription: null, error: '', reason: '', tab: 'overview', confirmSuspend: false, previewUrl: null, previewTitle: '' };
  const view = adminView(element, template, vm, { signal, navigate });
  const place = (location) => [location.city, location.district].filter(Boolean).join(' · ');

  Object.assign(vm, {
    label: verificationLabel,
    requestLabel: requestStatusLabel,
    initialsOf: () => (vm.item ? initials(vm.item.user?.first_name, vm.item.user?.last_name, vm.item.display_name.slice(0, 2).toUpperCase()) : '—'),
    city() {
      const location = vm.item?.locations?.find((l) => l.is_primary) ?? vm.item?.locations?.[0];
      return location ? place(location) : '—';
    },
    primaryLocation() {
      const location = vm.item?.locations?.find((l) => l.is_primary);
      return location ? place(location) : vm.city();
    },
    secondaryLocations: () => (vm.item?.locations ?? []).filter((l) => !l.is_primary),
    tabClass: (tab) => (vm.tab === tab
      ? 'border-b-2 border-brand-600 text-brand-700 py-3.5 px-3 flex items-center gap-2'
      : 'border-b-2 border-transparent text-slate-500 hover:text-dark-900 hover:border-slate-300 py-3.5 px-3 flex items-center gap-2 transition-colors'),
    inscribedOn: () => (vm.item?.created_at ? new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(vm.item.created_at)) : '—'),
    completedCount: () => vm.requests.filter((r) => r.status === 'completed').length,
    activeServicesCount: () => (vm.item?.services ?? []).filter((s) => s.is_active).length,
    stars: (rating) => Array.from({ length: Math.max(0, Math.min(5, Math.round(rating))) }),
    openPreview(url, title) {
      if (url) Object.assign(vm, { previewUrl: url, previewTitle: title });
    },
    closePreview: () => Object.assign(vm, { previewUrl: null, previewTitle: '' }),
    isOnline: () => Boolean(vm.item?.user?.is_online),
    presenceLabel: () => vm.item?.user?.presence_label || 'Hors ligne',
    run(action) {
      if (!vm.item) return;
      const requests = {
        verify: () => adminApi.verifyArtisan(id),
        reject: () => adminApi.rejectArtisan(id, vm.reason),
        suspend: () => adminApi.suspendArtisan(id),
        reopen: () => adminApi.reopenArtisan(id),
        restore: () => adminApi.restoreArtisan(id),
      };
      view.run(async () => {
        const res = await requests[action]();
        Object.assign(vm, { item: res.artisan, error: '', confirmSuspend: false });
      });
    },
  });
  view.update();
  view.load(adminApi.artisan(id, { signal }), (res) => {
    Object.assign(vm, { item: res.artisan, requests: res.requests ?? [], reviews: res.reviews ?? [], subscription: res.subscription ?? null });
  }, (message) => { vm.error = message; });
}
