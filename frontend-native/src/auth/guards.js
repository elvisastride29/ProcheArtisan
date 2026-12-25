// Équivalent de authGuard, roleGuard et guestGuard. Les droits réels restent contrôlés par Laravel.
export function homeFor(user) {
  switch (user?.role) {
    case 'admin':
      return '/admin/dashboard';
    case 'artisan':
      return user.profile_complete === false ? '/artisan/profile' : '/artisan/dashboard';
    case 'client':
      return '/client/dashboard';
    default:
      return '/';
  }
}

/** Retourne l'URL de redirection, ou null si l'accès est permis. */
export function checkAccess(route, { token, user }, fullPath) {
  if (route.guest && user) return homeFor(user);
  if (route.roles) {
    if (!token || !user) return `/login?redirect=${encodeURIComponent(fullPath)}`;
    if (!route.roles.includes(user.role)) return homeFor(user);
  }
  return null;
}

// Destination après connexion : uniquement un chemin interne de l'espace du rôle.
export function afterLoginUrl(user, redirect) {
  const path = String(redirect ?? '');
  const prefix = `/${user.role}/`;
  return path.startsWith(prefix) && !path.includes('//') && !path.includes('\\') ? path : homeFor(user);
}
