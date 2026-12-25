// Espace artisan (et création du profil à l'inscription).
import { http } from './client.js';

// Avec un fichier, le profil part en multipart ; sinon en JSON.
function profileBody(fields, photo, cipPhoto) {
  if (!photo && !cipPhoto) return fields;
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    if (Array.isArray(value)) value.forEach((item) => body.append(`${key}[]`, item));
    else if (value !== undefined && value !== null && value !== '') body.append(key, String(value));
  }
  if (photo) body.append('photo', photo);
  if (cipPhoto) body.append('cip_photo', cipPhoto);
  return body;
}

export const artisanApi = {
  profile: (options) => http.get('/artisan/profile', options),
  createProfile: (fields, photo, cipPhoto) => http.post('/artisan/profile', profileBody(fields, photo, cipPhoto)),
  updateProfile(fields, photo, cipPhoto) {
    const body = profileBody(fields, photo, cipPhoto);
    // PHP ne lit pas les fichiers d'une requête PUT : la mise à jour avec fichier passe par POST.
    return body instanceof FormData ? http.post('/artisan/profile/update', body) : http.put('/artisan/profile', body);
  },
  services: (options) => http.get('/artisan/services', options),
  addService: (service_id) => http.post('/artisan/services', { service_id }),
  setServiceActive: (id, is_active) => http.put(`/artisan/services/${id}`, { is_active }),
  locations: (options) => http.get('/artisan/locations', options),
  addLocation: (payload) => http.post('/artisan/locations', payload),
  updateLocation: (id, payload) => http.put(`/artisan/locations/${id}`, payload),
  deleteLocation: (id) => http.delete(`/artisan/locations/${id}`),
  achievements: (options) => http.get('/artisan/achievements', options),
  createAchievement(fields, image) {
    const body = new FormData();
    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined && value !== null && value !== '') body.append(key, String(value));
    }
    body.append('image', image);
    return http.post('/artisan/achievements', body);
  },
  deleteAchievement: (id) => http.delete(`/artisan/achievements/${id}`),
  requests: ({ status, ...options } = {}) => http.get('/artisan/requests', { ...options, params: { per_page: 200, page: 1, status } }),
  request: (id, options) => http.get(`/artisan/requests/${id}`, options),
  availableRequests: (options) => http.get('/artisan/requests/available', { ...options, params: { per_page: 50, page: 1 } }),
  expressInterest: (id, message) => http.post(`/artisan/requests/${id}/interest`, { message: message || null }),
  acceptRequest: (id) => http.post(`/artisan/requests/${id}/accept`, {}),
  rejectRequest: (id, reason) => http.post(`/artisan/requests/${id}/reject`, { rejection_reason: reason || null }),
  completeRequest: (id) => http.post(`/artisan/requests/${id}/complete`, {}),
  cancelRequest: (id, reason) => http.post(`/artisan/requests/${id}/cancel`, { cancellation_reason: reason || null }),
  reviews: (options) => http.get('/artisan/reviews', options),
  currentSubscription: (options) => http.get('/artisan/subscription', options),
  subscriptions: (options) => http.get('/artisan/subscriptions', options),
  subscribe: (subscription_plan_id) => http.post('/artisan/subscriptions', { subscription_plan_id }),
  cancelSubscription: (id) => http.post(`/artisan/subscriptions/${id}/cancel`, {}),
};
