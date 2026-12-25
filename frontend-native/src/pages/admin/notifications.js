import { adminApi } from '../../api/admin.js';
import { refreshUnread } from '../../services/notifications.js';
import { adminView, filterable, matchesQuery, uniqueSorted } from './common.js';
import template from './views/notifications.js';

const TOPICS = {
  verified: (n) => n.type === 'profile.verified',
  reviews: (n) => n.type.includes('review'),
  subscriptions: (n) => n.type.includes('subscription'),
  system: (n) => n.type.startsWith('request.') || n.type === 'message.received' || n.type === 'artisan.pending',
};

export default function notificationsPage(element, { signal, navigate }) {
  const vm = {
    items: [],
    stats: null,
    get visible() {
      const age = { '7d': 7, '30d': 30 };
      return vm.items.filter((n) => matchesQuery([n.title, n.body, n.type], vm.q)
        && (vm.readFilter !== 'unread' || !n.read_at)
        && (vm.readFilter !== 'read' || Boolean(n.read_at))
        && (!vm.typeFilter || n.type.toLowerCase().includes(vm.typeFilter.toLowerCase()))
        && (!vm.topicFilter || (TOPICS[vm.topicFilter]?.(n) ?? true))
        && (!age[vm.periodFilter] || new Date(n.created_at).getTime() >= Date.now() - age[vm.periodFilter] * 24 * 60 * 60 * 1000));
    },
  };
  filterable(vm, { q: '', readFilter: '', typeFilter: '', periodFilter: '', topicFilter: '' });
  const view = adminView(element, template, vm, { signal, navigate });
  const reload = () => {
    view.load(adminApi.notifications({ signal }), (res) => { vm.items = res.notifications; });
    view.load(adminApi.stats({ signal }), (res) => { vm.stats = res.stats; });
  };
  const read = (request) => view.run(async () => {
    await request();
    reload();
    refreshUnread();
  });
  const systemAlertCount = () => (vm.stats?.artisans_pending || 0) + (vm.stats?.reviews_hidden || 0) + (vm.stats?.requests_pending || 0);

  Object.assign(vm, {
    reload,
    systemAlertCount,
    setTopic(topic) {
      vm.topicFilter = vm.topicFilter === topic ? '' : topic;
      vm.pager.resetPage();
    },
    typeOptions: () => uniqueSorted(vm.items.map((n) => n.type)),
    paged: () => vm.pager.slice(vm.visible),
    unreadCount: () => vm.items.filter((n) => !n.read_at).length,
    readCount: () => vm.items.filter((n) => Boolean(n.read_at)).length,
    verifiedCount: () => vm.items.filter((n) => n.type === 'profile.verified').length,
    reviewAlertCount: () => vm.stats?.reviews_hidden ?? vm.items.filter((n) => n.type.includes('review')).length,
    subscriptionAlertCount: () => vm.stats?.subscriptions_expiring_soon ?? vm.items.filter((n) => n.type.includes('subscription')).length,
    systemHealthy: () => systemAlertCount() === 0,
    mark: (item) => read(() => adminApi.markRead(item.id)),
    markAll: () => read(() => adminApi.markAllRead()),
  });
  view.update();
  reload();
}
