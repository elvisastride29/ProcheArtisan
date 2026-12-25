import { http } from './client.js';

export const notificationsApi = {
  unreadCount: (options) => http.get('/notifications/unread-count', options),
  list: (options) => http.get('/notifications', { ...options, params: { per_page: 40, page: 1 } }),
  markRead: (id) => http.post(`/notifications/${id}/read`, {}),
  markAllRead: () => http.post('/notifications/read-all', {}),
};
