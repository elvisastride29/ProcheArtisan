import { notificationsApi } from '../../api/notifications.js';
import { store } from '../../store/store.js';
import { artisanView, pageCount, range } from './common.js';
import template from './views/notifications.js';

export function notificationKind(item) {
  const type = (item.type || '').toLowerCase();
  if (/review|avis/.test(type)) return 'review';
  if (/subscr|abonnement/.test(type)) return 'subscription';
  if (/account|profil|security|password/.test(type)) return 'account';
  return 'request';
}

export default function notificationsPage(element, { signal, navigate }) {
  const vm = { items: [], tab: 'all', type: 'all', page: 1, pageSize: 8 };
  const view = artisanView(element, template, vm, { signal, navigate });
  const unreadCount = () => vm.items.filter((n) => !n.read_at).length;
  const reload = () => view.load(notificationsApi.list({ signal }), (res) => {
    vm.items = res.notifications ?? [];
    store.set({ unread: res.unread_count ?? unreadCount() });
  });
  const filtered = () => vm.items.filter((n) => (vm.tab === 'all' || (vm.tab === 'read') === !!n.read_at) && (vm.type === 'all' || notificationKind(n) === vm.type));
  const lastPage = () => pageCount(filtered(), vm.pageSize);
  const send = async (request) => {
    try {
      await request;
      reload();
    } catch {
      // La liste reste inchangée : l'utilisateur peut réessayer.
    }
  };

  Object.defineProperty(vm, 'pageItems', { get: () => filtered().slice((vm.page - 1) * vm.pageSize, vm.page * vm.pageSize) });
  Object.assign(vm, {
    unreadCount,
    filtered,
    lastPage,
    kindOf: notificationKind,
    readCount: () => vm.items.length - unreadCount(),
    typeCount: (kind) => vm.items.filter((n) => notificationKind(n) === kind).length,
    pages: () => range(lastPage()),
    goPage(page) {
      vm.page = Math.min(lastPage(), Math.max(1, page));
    },
    setTab(tab) {
      Object.assign(vm, { tab, page: 1 });
    },
    setType(type) {
      Object.assign(vm, { type, page: 1 });
    },
    requestId(item) {
      const id = Number(item.data?.service_request_id ?? item.data?.request_id);
      return Number.isFinite(id) && id > 0 ? id : null;
    },
    mark: (item) => send(notificationsApi.markRead(item.id)),
    markAll: () => send(notificationsApi.markAllRead()),
  });
  view.update();
  reload();
}
