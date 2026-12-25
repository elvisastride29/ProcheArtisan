import { http } from '../api/client.js';
import { session } from './session.js';

const persist = (response) => {
  session.setToken(response.token);
  session.setUser(response.user);
  return response;
};

const storeUser = (response) => {
  session.setUser(response.user);
  return response;
};

export const auth = {
  login: async (email, password) => persist(await http.post('/auth/login', { email, password })),
  registerClient: async (payload) => persist(await http.post('/auth/register/client', payload)),
  registerArtisan: async (payload) => persist(await http.post('/auth/register/artisan', payload)),
  exchangeGoogleCode: async (exchange) => persist(await http.post('/auth/google/exchange', { exchange })),
  forgotPassword: (email) => http.post('/auth/forgot-password', { email }),
  validateResetToken: (email, token) => http.get('/auth/reset-password', { params: { email, token } }),
  resetPassword: (payload) => http.post('/auth/reset-password', payload),
  refreshMe: async (options) => storeUser(await http.get('/auth/me', options)),
  updateMe: async (payload) => storeUser(await http.put('/auth/me', payload)),
  updatePassword: (payload) => http.put('/auth/password', payload),
  heartbeat: () => http.post('/auth/heartbeat', {}),
  async logout() {
    try {
      if (session.token()) await http.post('/auth/logout', {});
    } catch {
      // Le jeton local est supprimé même si le serveur est injoignable.
    } finally {
      session.clear();
    }
  },
};
