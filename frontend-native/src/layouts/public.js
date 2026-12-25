import { publicApi } from '../api/public.js';
import { auth } from '../auth/auth.js';
import { homeFor } from '../auth/guards.js';
import { logo } from '../components/logo.js';
import { store } from '../store/store.js';
import { on } from '../utils/dom.js';
import { html, render } from '../utils/html.js';

const NAV = [
  ['/', 'Accueil'],
  ['/search', 'Trouver un artisan'],
  ['/comment-ca-marche', 'Comment ça marche'],
  ['/tarifs', 'Tarifs'],
  ['/contact', 'Contact'],
];
// Pages sans en-tête ni pied de page.
const BARE = /^\/(login|auth\/google|register|mot-de-passe-oublie|reinitialiser-mot-de-passe)/;

const header = () => html`
  <div class="max-w-container-max mx-auto px-gutter-mobile md:px-gutter-desktop h-16 flex items-center justify-between gap-3">
    <a class="public-header-logo flex items-center min-w-0 focus:outline-none" href="/">${logo()}</a>
    <nav class="hidden lg:flex items-center gap-4 xl:gap-6">
      ${NAV.map(([href, label]) => html`<a href="${href}" data-nav class="font-label-md text-on-surface-variant hover:text-primary transition-colors">${label}</a>`)}
    </nav>
    <div class="flex items-center gap-2 shrink-0">
      <div data-account class="flex items-center gap-2"></div>
      <button type="button" data-menu-toggle class="lg:hidden w-10 h-10 rounded-lg hover:bg-surface-container inline-flex items-center justify-center text-on-surface" aria-expanded="false" aria-label="Ouvrir le menu">
        <span class="material-symbols-outlined">menu</span>
      </button>
    </div>
  </div>
  <div data-menu hidden class="lg:hidden border-t border-outline-variant/30 bg-surface-container-lowest px-gutter-mobile py-4 flex-col gap-1">
    ${[...NAV, ['/a-propos', 'À propos']].map(([href, label]) => html`<a href="${href}" class="px-3 py-2 rounded-lg font-label-md text-on-surface hover:bg-surface-container">${label}</a>`)}
    <div data-account-mobile class="pt-2 mt-1 border-t border-outline-variant/30 flex flex-col gap-2"></div>
  </div>`;

const column = (span, heading, links) => html`
  <div class="${span} flex flex-col gap-3">
    <h4 class="font-label-sm font-semibold tracking-wider uppercase text-white/90">${heading}</h4>
    ${links.map(([href, label]) => html`<a class="public-footer-link font-body-sm text-white/70" href="${href}">${label}</a>`)}
  </div>`;

const footer = () => html`
  <div class="max-w-container-max mx-auto px-gutter-mobile md:px-gutter-desktop">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
      <div class="lg:col-span-4 flex flex-col gap-4">
        <a class="inline-flex items-center" href="/">${logo({ inverse: true })}</a>
        <p class="font-body-sm text-white/70 max-w-sm leading-relaxed">La plateforme béninoise pour trouver un artisan vérifié près de chez vous, et pour les professionnels qui veulent plus de chantiers sans commission.</p>
        <div class="flex flex-col gap-1.5 font-body-sm text-white/70">
          <span data-contact class="contents"></span>
          <span class="inline-flex items-center gap-2"><span class="material-symbols-outlined text-base text-primary-fixed">location_on</span>Cotonou · Abomey-Calavi · Porto-Novo</span>
        </div>
        <div data-contact-icons class="contents"></div>
      </div>
      ${column('lg:col-span-2', 'Navigation', [...NAV.slice(0, 4), ['/devenir-artisan', 'Devenir artisan'], ['/contact', 'Contact']])}
      ${column('lg:col-span-3', 'Aide', [['/contact', 'Nous contacter'], ['/a-propos', 'À propos'], ['/tarifs', 'Formules Gratuit & Premium']])}
      <div class="lg:col-span-3 flex flex-col gap-3">
        <h4 class="font-label-sm font-semibold tracking-wider uppercase text-white/90">Légal</h4>
        <a class="public-footer-link font-body-sm text-white/70" href="/conditions">Conditions d’utilisation</a>
        <a class="public-footer-link font-body-sm text-white/70" href="/confidentialite">Politique de confidentialité</a>
        <p class="font-caption text-white/50 pt-2">Mise en relation directe — aucun paiement d’artisan en ligne.</p>
      </div>
    </div>
    <div class="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
      <p class="font-caption text-white/55">© 2026 ProcheArtisan. Tous droits réservés.</p>
      <p class="font-caption text-white/55">Conçu pour les artisans et les ménages du Bénin.</p>
    </div>
  </div>`;

export function publicLayout({ navigate }) {
  const element = document.createElement('div');
  render(
    element,
    html`<header class="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant/30">${header()}</header>
      <div data-outlet tabindex="-1" class="outline-none"></div>
      <footer class="w-full bg-[#213145] text-white pt-16 pb-8">${footer()}</footer>`,
  );
  const find = (selector) => element.querySelector(selector);
  const menu = find('[data-menu]');
  const toggle = find('[data-menu-toggle]');

  function setMenu(open) {
    menu.hidden = !open;
    menu.classList.toggle('flex', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.firstElementChild.textContent = open ? 'close' : 'menu';
  }

  function account() {
    const { user } = store.get();
    const primary = 'items-center justify-center font-label-md bg-primary hover:bg-primary-container text-on-primary h-10 px-4 rounded-lg transition-colors shadow-sm';
    render(
      find('[data-account]'),
      user
        ? html`<a class="hidden sm:inline-flex ${primary}" href="${homeFor(user)}">Mon espace</a>
            <button type="button" data-logout class="hidden sm:inline-flex items-center justify-center font-label-md text-on-surface-variant hover:text-primary h-10 px-3 rounded-lg">Déconnexion</button>`
        : html`<a class="inline-flex ${primary}" href="/login">Se connecter</a>`,
    );
    render(
      find('[data-account-mobile]'),
      html`<a class="mx-3 h-10 rounded-lg bg-primary text-on-primary font-label-md inline-flex items-center justify-center" href="${user ? homeFor(user) : '/login'}">${user ? 'Mon espace' : 'Se connecter'}</a>`,
    );
  }

  on(element, 'click', '[data-menu-toggle]', () => setMenu(menu.hidden));
  on(element, 'click', '[data-logout]', async () => {
    await auth.logout();
    navigate('/login');
  });
  account();
  const unsubscribe = store.subscribe(account);

  publicApi
    .publicSettings()
    .then(({ settings }) => {
      const email = settings?.['platform.contact_email'];
      if (typeof email !== 'string' || !email) return;
      render(
        find('[data-contact]'),
        html`<a class="public-footer-link inline-flex items-center gap-2 hover:text-white" href="mailto:${email}"><span class="material-symbols-outlined text-base text-primary-fixed">mail</span>${email}</a>`,
      );
      render(
        find('[data-contact-icons]'),
        html`<div class="flex items-center gap-2 pt-1">
          <a class="public-footer-icon" href="mailto:${email}" aria-label="Écrire à ${email}"><span class="material-symbols-outlined text-lg">mail</span></a>
          <a class="public-footer-icon" href="/contact" aria-label="Page contact"><span class="material-symbols-outlined text-lg">forum</span></a>
        </div>`,
      );
    })
    .catch(() => {});

  return {
    element,
    outlet: find('[data-outlet]'),
    update({ path }) {
      setMenu(false);
      const bare = BARE.test(path);
      find('header').hidden = bare;
      find('footer').hidden = bare;
      element.querySelectorAll('[data-nav]').forEach((link) => {
        const active = link.getAttribute('href') === path;
        link.classList.toggle('text-primary', active);
        link.classList.toggle('font-semibold', active);
        link.toggleAttribute('aria-current', active);
      });
    },
    destroy: unsubscribe,
  };
}
