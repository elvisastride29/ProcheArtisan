import { configureClient } from './api/client.js';
import { auth } from './auth/auth.js';
import { checkAccess } from './auth/guards.js';
import { session } from './auth/session.js';
import { errorState, loading } from './components/states.js';
import { publicLayout } from './layouts/public.js';
import { spaceLayout } from './layouts/space.js';
import { createRouter } from './router/router.js';
import { notFound, routes } from './router/routes.js';
import { render } from './utils/html.js';

const root = document.getElementById('app');

const router = createRouter({
  root,
  routes,
  notFound,
  layouts: { public: publicLayout, client: spaceLayout('client'), artisan: spaceLayout('artisan'), admin: spaceLayout('admin') },
  guard: (route, fullPath) => checkAccess(route, { token: session.token(), user: session.user() }, fullPath),
  title: (route) => `${route.title} · ProcheArtisan`,
  onLoading: (busy) => document.body.classList.toggle('pa-navigating', busy),
  renderError(element, error) {
    console.error(error);
    render(element, errorState('Cette page n’a pas pu être affichée.'));
    element.querySelector('[data-retry]').addEventListener('click', () => location.reload());
  },
});

configureClient({
  getToken: session.token,
  onUnauthorized() {
    if (!session.token() && !session.user()) return;
    const from = location.pathname + location.search;
    session.clear();
    const keep = from !== '/' && !from.startsWith('/login');
    router.navigate(keep ? `/login?redirect=${encodeURIComponent(from)}` : '/login');
  },
  onMaintenance() {
    if (location.pathname !== '/maintenance') router.navigate('/maintenance');
  },
});

async function boot() {
  session.restore();
  if (session.token()) {
    render(root, loading());
    try {
      await auth.refreshMe();
    } catch (error) {
      // Panne réseau ou serveur : on garde la session ; seul un refus du jeton l'efface.
      if (error.status === 401 || error.status === 403) session.clear();
    }
  }
  await router.start();
}

boot();
