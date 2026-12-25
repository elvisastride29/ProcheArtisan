// Espace client. Les notifications sont communes à tous les rôles.
import { http } from './client.js';

export const clientApi = {
  requests: (options) => http.get('/client/requests', { ...options, params: { per_page: 50, page: 1 } }),
  request: (id, options) => http.get(`/client/requests/${id}`, options),
  createRequest({ photos = [], ...fields }) {
    const body = new FormData();
    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined && value !== null && value !== '') body.append(key, value instanceof File ? value : String(value));
    }
    for (const photo of photos) body.append('photos[]', photo);
    return http.post('/client/requests', body);
  },
  cancelRequest: (id, reason) => http.post(`/client/requests/${id}/cancel`, { cancellation_reason: reason || null }),
  reviews: (options) => http.get('/client/reviews', { ...options, params: { per_page: 50, page: 1 } }),
  createReview: (id, rating, comment) => http.post(`/client/requests/${id}/review`, { rating, comment: comment || null }),
};
