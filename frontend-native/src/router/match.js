export function normalizePath(path) {
  return path.length > 1 ? path.replace(/\/+$/, '') || '/' : path;
}

/** Première route correspondante : déclarer les chemins fixes avant les chemins à paramètres. */
export function matchRoute(routes, pathname) {
  const segments = normalizePath(pathname).split('/');
  for (const route of routes) {
    const pattern = route.path.split('/');
    if (pattern.length !== segments.length) continue;
    const params = {};
    const matches = pattern.every((part, i) => {
      if (!part.startsWith(':')) return part === segments[i];
      try {
        params[part.slice(1)] = decodeURIComponent(segments[i]);
      } catch {
        return false;
      }
      return segments[i] !== '';
    });
    if (matches) return { route, params };
  }
  return null;
}
