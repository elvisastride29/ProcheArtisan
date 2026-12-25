import { http } from './client.js';

const list = (body) => (Array.isArray(body) ? body : (body?.data ?? body?.plans ?? []));

export const publicApi = {
  categories: async (options) => list(await http.get('/catalog/categories', options)),
  services: async (categoryId, options) => list(await http.get(`/catalog/categories/${categoryId}/services`, options)),
  artisans: (params, options) => http.get('/artisans', { ...options, params }),
  artisan: (id, options) => http.get(`/artisans/${encodeURIComponent(id)}`, options),
  recentRequests: (options) => http.get('/requests/recent', options),
  subscriptionPlans: async (options) => list(await http.get('/subscription-plans', options)),
  publicSettings: (options) => http.get('/settings/public', options),
  sendContact: (payload) => http.post('/contact', payload),
};
