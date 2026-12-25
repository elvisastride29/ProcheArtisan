import { adminApi } from '../api/admin.js';
import { artisanApi } from '../api/artisan.js';
import { auth } from '../auth/auth.js';
import { logo } from '../components/logo.js';
import { refreshUnread } from '../services/notifications.js';
import { startPresence } from '../services/presence.js';
import { store } from '../store/store.js';
import { on } from '../utils/dom.js';
import { fullName } from '../utils/format.js';
import { html, render } from '../utils/html.js';
import { spaces } from './navigation.js';

const BADGES = {
  unread: 'bg-error-container text-on-error-container',
  'pending-artisans': 'bg-error-container text-on-error-container',
  reviews: 'bg-surface-container-highest text-on-surface',
  subscription: 'bg-primary/15 text-primary',
};

const link = ([href, icon, label, exact, badge]) => html`
  <a href="${href}" data-nav ${exact ? 'data-exact' : ''} class="flex items-center justify-between px-sm py-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors">
    <div class="flex items-center gap-xs">
      <span class="material-symbols-outlined text-lg">${icon}</span>
      <span class="font-label-md text-label-md">${label}</span>
    </div>
    ${badge ? html`<span data-badge="${badge === true ? 'unread' : badge}" hidden class="admin-nav-badge px-xs py-xxs rounded-full ${BADGES[badge === true ? 'unread' : badge] ?? 'bg-secondary-container text-on-secondary-container'} font-caption text-caption font-semibold"></span>` : ''}
  </a>`;

export const spaceLayout = (name) => ({ navigate }) => {
  const space = spaces[name];
  const user = store.get().user;
  const element = document.createElement('div');
  element.className = 'min-h-screen bg-surface font-body-md text-on-surface antialiased';

  render(
    element,
    html`
    <button type="button" data-backdrop hidden class="fixed inset-0 bg-on-surface/40 z-40 lg:hidden" aria-label="Fermer le menu"></button>
    <aside class="fixed left-0 top-0 h-screen w-72 bg-surface-container-lowest shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-50 hidden lg:flex flex-col justify-between overflow-y-auto">
      <div class="p-md">
        <div class="flex items-center gap-xs mb-lg"><a class="flex items-center gap-xs" href="/${name}/dashboard">${logo()}</a></div>
        <nav class="flex flex-col gap-xs">
          ${space.sections.map(([title, links]) => html`<div class="mt-sm mb-xxs px-xs font-caption text-caption text-secondary uppercase tracking-wider">${title}</div>${links.map(link)}`)}
        </nav>
      </div>
      <div class="p-md border-t border-outline-variant/30 flex flex-col gap-xs">
        <div class="px-xs font-caption text-caption text-secondary uppercase tracking-wider">Compte</div>
        ${space.account.map(link)}
        <button type="button" data-logout class="flex items-center gap-xs px-sm py-xs rounded-lg text-error hover:bg-error-container hover:text-on-error-container transition-colors">
          <span class="material-symbols-outlined text-lg">logout</span><span class="font-label-md text-label-md">Déconnexion</span>
        </button>
      </div>
    </aside>
    <div class="lg:pl-72 min-h-screen">
      <header class="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 flex items-center justify-between px-lg">
        <div class="flex items-center gap-md">
          <button type="button" data-menu-toggle class="lg:hidden p-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high" aria-label="Menu" aria-expanded="false">
            <span class="material-symbols-outlined">menu</span>
          </button>
          ${space.search
            ? space.searchPlaceholder
              ? html`<form data-search role="search" class="relative hidden sm:flex items-center"><span class="material-symbols-outlined absolute left-sm text-secondary pointer-events-none text-lg">search</span><input class="h-10 pl-xl pr-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-primary font-body-sm text-body-sm w-80" type="search" name="q" placeholder="${space.searchPlaceholder}" aria-label="${space.searchPlaceholder}"></form>`
              : html`<form data-search role="search" class="hidden sm:flex"><input class="pa-input" type="search" name="q" placeholder="Rechercher un artisan" aria-label="Rechercher un artisan"></form>`
            : ''}
          ${!space.search || space.status
            ? html`<div class="hidden ${space.status ? 'xl:flex' : 'sm:flex'} items-center gap-xs px-xs py-xxs rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm"><span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span><span>${space.status ?? `${space.label} (Cotonou / Bénin)`}</span></div>`
            : ''}
        </div>
        <div class="flex items-center gap-md">
          ${space.action ? html`<a class="hidden sm:inline-flex items-center gap-xs h-10 px-md rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md shadow-sm" href="${space.action[0]}"><span class="material-symbols-outlined text-lg">add</span><span>${space.action[1]}</span></a>` : ''}
          <a class="relative p-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface" href="/${name}/notifications" aria-label="Notifications">
            <span class="material-symbols-outlined">notifications</span>
            <span data-dot hidden class="absolute top-xs right-xs w-2 h-2 rounded-full bg-error ring-2 ring-surface"></span>
          </a>
          <div class="flex items-center gap-sm pl-xs">
            <div class="text-right hidden sm:block">
              <div class="font-label-md text-label-md text-on-surface leading-tight" data-name></div>
              <div class="font-caption text-caption text-secondary leading-tight">${space.role}</div>
            </div>
            <div class="relative w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-sm ring-1 ring-outline-variant">
              <span data-initial></span>
              ${name === 'artisan' ? html`<span class="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-primary ring-2 ring-surface" title="En ligne"></span>` : ''}
            </div>
          </div>
        </div>
      </header>
      <div data-outlet tabindex="-1" class="pt-16 outline-none"></div>
    </div>`,
  );

  const find = (selector) => element.querySelector(selector);
  const all = (selector) => element.querySelectorAll(selector);

  const counters = {};

  function showBadge(name, value) {
    counters[name] = value;
    all(`[data-badge="${name}"]`).forEach((badge) => {
      badge.hidden = !value;
      badge.textContent = value || '';
    });
  }

  function sync({ user: current = user, unread }) {
    const label = fullName(current);
    find('[data-name]').textContent = label;
    find('[data-initial]').textContent = label.charAt(0) || space.role.charAt(0);
    find('[data-dot]').hidden = !unread;
    showBadge('unread', unread);
  }

  function setMenu(open) {
    find('aside').classList.toggle('hidden', !open);
    find('aside').classList.toggle('flex', open);
    find('[data-backdrop]').hidden = !open;
    find('[data-menu-toggle]').setAttribute('aria-expanded', String(open));
  }

  on(element, 'click', '[data-menu-toggle]', () => setMenu(find('aside').classList.contains('hidden')));
  on(element, 'click', '[data-backdrop]', () => setMenu(false));
  on(element, 'click', '[data-logout]', async () => {
    await auth.logout();
    navigate('/login');
  });
  on(element, 'submit', '[data-search]', (event, form) => {
    event.preventDefault();
    const q = form.elements.q.value.trim();
    navigate(q ? `${space.search}?q=${encodeURIComponent(q)}` : space.search);
  });

  sync(store.get());
  const unsubscribe = store.subscribe(sync);
  const stopPresence = name === 'artisan' ? startPresence() : null;
  if (name === 'artisan') {
    // Compteurs du menu, lus à l’ouverture de l’espace : leur échec ne bloque rien.
    const total = (res) => res.meta?.total ?? res.requests.length;
    artisanApi.requests({ status: 'pending' }).then((res) => showBadge('pending', total(res))).catch(() => {});
    artisanApi.availableRequests().then((res) => showBadge('available', total(res))).catch(() => {});
    artisanApi.currentSubscription().then((res) => showBadge('subscription', res.subscription?.status === 'active' ? 'Actif' : '')).catch(() => {});
  }

  if (name === 'admin') {
    adminApi.pendingArtisans().then((res) => showBadge('pending-artisans', res.meta?.total ?? res.artisans.length)).catch(() => {});
    adminApi.stats().then(({ stats }) => {
      showBadge('requests', stats.requests_pending);
      showBadge('reviews', stats.reviews_hidden);
    }).catch(() => {});
  }

  return {
    element,
    outlet: find('[data-outlet]'),
    update({ path }) {
      setMenu(false);
      refreshUnread();
      all('[data-nav]').forEach((item) => {
        const href = item.getAttribute('href');
        const active = item.hasAttribute('data-exact') ? path === href : path === href || path.startsWith(`${href}/`);
        item.classList.toggle('admin-nav-active', active);
        item.classList.toggle('font-bold', active);
        if (active) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
    },
    destroy() {
      unsubscribe();
      stopPresence?.();
    },
  };
};
