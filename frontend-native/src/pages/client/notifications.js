import { notificationsApi } from '../../api/notifications.js';
import { store } from '../../store/store.js';
import { clientView } from './common.js';
import template from './views/notifications.js';

export default function notificationsPage(element, { signal, navigate }) {
  const vm = { items: [], tab: 'all', loaded: false, error: '', busy: false };
  const view = clientView(element, template, vm, { signal, navigate });
  const unreadCount = () => vm.items.filter((item) => !item.read_at).length;

  async function reload() {
    vm.loaded = false;
    vm.error = '';
    view.update();
    try {
      const res = await notificationsApi.list({ signal });
      vm.items = res.notifications ?? [];
      store.set({ unread: res.unread_count ?? unreadCount() });
    } catch (error) {
      if (error.kind === 'abort') return;
      vm.error = 'Impossible de charger vos notifications.';
    }
    vm.loaded = true;
    view.update();
  }

  async function mark(item, refresh = true) {
    if (item.read_at) return;
    try {
      await notificationsApi.markRead(item.id);
    } catch {
      return;
    }
    item.read_at = new Date().toISOString();
    store.set({ unread: unreadCount() });
    if (refresh && !signal.aborted) reload();
  }

  const requestId = (item) => {
    const id = Number(item.data?.service_request_id ?? item.data?.request_id);
    return Number.isFinite(id) && id > 0 ? id : null;
  };

  Object.assign(vm, {
    reload,
    mark,
    requestId,
    unreadCount,
    readCount: () => vm.items.length - unreadCount(),
    filtered: () => (vm.tab === 'all' ? vm.items : vm.items.filter((item) => (vm.tab === 'read') === !!item.read_at)),
    open(item) {
      const id = requestId(item);
      mark(item, false);
      if (id) navigate(`/client/requests/${id}`);
    },
    async markAll() {
      if (!unreadCount() || vm.busy) return;
      vm.busy = true;
      try {
        await notificationsApi.markAllRead();
        store.set({ unread: 0 });
        reload();
      } catch {
        vm.error = 'Impossible de tout marquer comme lu.';
      }
      vm.busy = false;
      view.update();
    },
    setTab(tab) {
      vm.tab = tab;
    },
  });
  reload();
}
