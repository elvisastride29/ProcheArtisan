import { matchRoute, normalizePath } from './match.js';

// Chemins servis par Laravel : le navigateur les charge normalement.
const SERVER_PATHS = /^\/(api|storage)(\/|$)/;

/**
 * Contrat d'une page : export default function (element, contexte) -> nettoyage optionnel.
 * contexte = { params, query, path, signal, navigate } ; signal est annulé en quittant la page.
 * Une page peut retourner { update(query), destroy() } pour suivre son URL sans être reconstruite.
 */
export function createRouter({ routes, notFound, root, layouts, guard, onLoading, renderError, title }) {
  let sequence = 0;
  let current = null; // { controller, cleanup, update, route, path }
  let layout = null; // { name, instance }
  let currentUrl = '';
  let currentKey = '';
  const scrolls = new Map();
  const newKey = () => Math.random().toString(36).slice(2);

  function dispose() {
    current?.controller.abort();
    current?.cleanup?.();
    current = null;
  }

  function useLayout(name) {
    if (layout?.name === name) return layout.instance;
    layout?.instance.destroy?.();
    const instance = layouts[name]({ navigate });
    root.replaceChildren(instance.element);
    layout = { name, instance };
    return instance;
  }

  async function show({ restore = false, initial = false } = {}) {
    const id = ++sequence;
    let url = new URL(location.href);
    let match = null;

    // Redirections successives (alias, guards), sans ajouter d'entrée à l'historique.
    for (let hops = 0; hops < 5; hops += 1) {
      match = matchRoute(routes, url.pathname) ?? { route: notFound, params: {} };
      const target = match.route.redirect ?? guard(match.route, url.pathname + url.search);
      if (!target) break;
      history.replaceState(history.state, '', target);
      url = new URL(location.href);
    }
    currentUrl = url.pathname + url.search;

    const { route, params } = match;
    const path = normalizePath(url.pathname);
    if (current?.update && current.route === route && current.path === path) {
      current.update(url.searchParams);
      return;
    }
    onLoading?.(true);
    let page;
    try {
      page = (await route.load()).default;
    } catch (error) {
      if (id === sequence) {
        onLoading?.(false);
        dispose();
        renderError(useLayout(route.layout).outlet, error);
      }
      return;
    }
    if (id !== sequence) return; // Une navigation plus récente a pris le relais.
    onLoading?.(false);

    dispose();
    const shell = useLayout(route.layout);
    shell.update?.({ path, route });
    document.title = title(route);

    const element = document.createElement('div');
    shell.outlet.replaceChildren(element);
    const controller = new AbortController();
    const entry = { controller, cleanup: null, update: null, route, path };
    current = entry;

    if (!restore) scrollTo(0, 0);
    if (!initial) shell.outlet.focus({ preventScroll: true });

    try {
      const result = await page(element, {
        params,
        path,
        route,
        query: url.searchParams,
        signal: controller.signal,
        navigate,
      });
      const cleanup = typeof result === 'function' ? result : result?.destroy;
      if (controller.signal.aborted) cleanup?.();
      else {
        entry.cleanup = cleanup;
        entry.update = result?.update ?? null;
        if (restore) scrollTo(0, scrolls.get(currentKey) ?? 0);
      }
    } catch (error) {
      if (!controller.signal.aborted) renderError(element, error);
    }
  }

  function navigate(to, { replace = false } = {}) {
    const url = new URL(to, location.href);
    const next = url.pathname + url.search + url.hash;
    if (replace || next === location.pathname + location.search + location.hash) {
      history.replaceState({ key: currentKey }, '', next);
    } else {
      currentKey = newKey();
      history.pushState({ key: currentKey }, '', next);
    }
    return show();
  }

  function onClick(event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || SERVER_PATHS.test(url.pathname)) return;
    if (url.hash && url.pathname + url.search === location.pathname + location.search) return;
    event.preventDefault();
    navigate(url.href);
  }

  return {
    navigate,
    refresh: () => show(),
    start() {
      history.scrollRestoration = 'manual';
      currentKey = history.state?.key ?? newKey();
      history.replaceState({ key: currentKey }, '');
      addEventListener('scroll', () => scrolls.set(currentKey, scrollY), { passive: true });
      addEventListener('popstate', (event) => {
        currentKey = event.state?.key ?? newKey();
        // Un simple changement d'ancre ne recharge pas la page.
        if (location.pathname + location.search !== currentUrl) show({ restore: true });
      });
      document.addEventListener('click', onClick);
      return show({ initial: true });
    },
  };
}
