import { notificationsApi } from '../api/notifications.js';
import { store } from '../store/store.js';

export async function refreshUnread() {
  try {
    const { unread_count: unread = 0 } = await notificationsApi.unreadCount();
    store.set({ unread });
  } catch {
    store.set({ unread: 0 });
  }
}
