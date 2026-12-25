import { store } from '../store/store.js';

// Mêmes clés que l'application Angular : à la bascule, personne n'est déconnecté.
const TOKEN_KEY = 'pa_token';
const USER_KEY = 'pa_user';

export const session = {
  token: () => localStorage.getItem(TOKEN_KEY),
  user: () => store.get().user,
  restore() {
    try {
      store.set({ user: JSON.parse(localStorage.getItem(USER_KEY)) });
    } catch {
      store.set({ user: null });
    }
  },
  setToken: (token) => localStorage.setItem(TOKEN_KEY, token),
  setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    store.set({ user });
  },
  clear() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    store.set({ user: null, unread: 0 });
  },
};
