// Les URL sont identiques à celles d'Angular (e-mails, Google OAuth et favoris en dépendent).
// Une page non migrée utilise « pending » : pour la migrer, remplacer par son propre load.
const placeholder = () => import('../pages/placeholder.js');

const make = (layout, access) => (path, title, load = placeholder) => ({ path, title, load, layout, ...access });
const page = make('public', {});
const guest = make('public', { guest: true });
const client = make('client', { roles: ['client'] });
const artisan = make('artisan', { roles: ['artisan'] });
const admin = make('admin', { roles: ['admin'] });
const redirect = (path, to) => ({ path, redirect: to });

export const routes = [
  page('/', 'Accueil', () => import('../pages/public/home.js')),
  page('/search', 'Trouver un artisan', () => import('../pages/public/search.js')),
  page('/artisans/:id', 'Profil artisan', () => import('../pages/public/artisan.js')),
  guest('/login', 'Connexion', () => import('../pages/public/login.js')),
  page('/auth/google/callback', 'Connexion Google', () => import('../pages/public/google-callback.js')),
  guest('/mot-de-passe-oublie', 'Mot de passe oublié', () => import('../pages/public/forgot-password.js')),
  guest('/reinitialiser-mot-de-passe', 'Réinitialisation du mot de passe', () => import('../pages/public/reset-password.js')),
  guest('/register', 'Inscription', () => import('../pages/public/static.js').then((m) => ({ default: m.registerChoice }))),
  guest('/register/client', 'Inscription client', () => import('../pages/public/register-client.js')),
  guest('/register/artisan', 'Inscription artisan', () => import('../pages/public/register-artisan.js')),
  page('/devenir-artisan', 'Devenir artisan', () => import('../pages/public/static.js').then((m) => ({ default: m.become }))),
  page('/comment-ca-marche', 'Comment ça marche', () => import('../pages/public/static.js').then((m) => ({ default: m.how }))),
  page('/tarifs', 'Tarifs', () => import('../pages/public/pricing.js')),
  page('/a-propos', 'À propos', () => import('../pages/public/static.js').then((m) => ({ default: m.about }))),
  page('/confidentialite', 'Confidentialité', () => import('../pages/public/static.js').then((m) => ({ default: m.privacy }))),
  page('/conditions', 'Conditions d’utilisation', () => import('../pages/public/static.js').then((m) => ({ default: m.terms }))),
  page('/contact', 'Contact', () => import('../pages/public/contact.js')),
  page('/maintenance', 'Maintenance', () => import('../pages/maintenance.js')),
  page('/_composants', 'Composants', () => import('../pages/components-demo.js')),

  redirect('/client', '/client/dashboard'),
  client('/client/dashboard', 'Tableau de bord', () => import('../pages/client/dashboard.js')),
  client('/client/search', 'Rechercher un artisan', () => import('../pages/client/search.js')),
  client('/client/artisans/:id', 'Profil artisan', () => import('../pages/client/artisan.js')),
  client('/client/requests/new', 'Publier une demande', () => import('../pages/client/new-request.js')),
  client('/client/requests', 'Mes demandes', () => import('../pages/client/requests.js')),
  client('/client/requests/:id', 'Détail de la demande', () => import('../pages/client/request-detail.js')),
  client('/client/reviews', 'Mes avis', () => import('../pages/client/reviews.js')),
  client('/client/notifications', 'Notifications', () => import('../pages/client/notifications.js')),
  client('/client/profile', 'Mon profil', () => import('../pages/client/settings.js')),
  client('/client/settings', 'Paramètres', () => import('../pages/client/settings.js')),
  client('/client/security', 'Sécurité', () => import('../pages/client/security.js')),

  redirect('/artisan', '/artisan/dashboard'),
  artisan('/artisan/dashboard', 'Tableau de bord', () => import('../pages/artisan/dashboard.js')),
  artisan('/artisan/profile', 'Mon profil', () => import('../pages/artisan/profile.js')),
  artisan('/artisan/services', 'Mes services', () => import('../pages/artisan/services.js')),
  artisan('/artisan/locations', 'Zones d’intervention', () => import('../pages/artisan/locations.js')),
  artisan('/artisan/achievements', 'Réalisations', () => import('../pages/artisan/achievements.js')),
  artisan('/artisan/requests', 'Mes demandes', () => import('../pages/artisan/requests.js')),
  artisan('/artisan/requests/available', 'Demandes disponibles', () => import('../pages/artisan/available-requests.js')),
  artisan('/artisan/requests/:id', 'Détail de la demande', () => import('../pages/artisan/request-detail.js')),
  artisan('/artisan/reviews', 'Avis', () => import('../pages/artisan/reviews.js')),
  artisan('/artisan/notifications', 'Notifications', () => import('../pages/artisan/notifications.js')),
  artisan('/artisan/subscription', 'Mon abonnement', () => import('../pages/artisan/subscription.js')),
  artisan('/artisan/account', 'Mon compte', () => import('../pages/artisan/account.js')),
  artisan('/artisan/settings', 'Paramètres', () => import('../pages/artisan/settings.js')),
  artisan('/artisan/security', 'Sécurité', () => import('../pages/artisan/security.js')),

  redirect('/admin', '/admin/dashboard'),
  redirect('/admin/subscription-plans', '/admin/plans'),
  admin('/admin/dashboard', 'Tableau de bord', () => import('../pages/admin/dashboard.js')),
  admin('/admin/statistics', 'Statistiques', () => import('../pages/admin/statistics.js')),
  admin('/admin/artisans/pending', 'Artisans en attente', () => import('../pages/admin/artisans-pending.js')),
  admin('/admin/artisans/suspended', 'Artisans suspendus', () => import('../pages/admin/artisans-suspended.js')),
  admin('/admin/artisans/:id', 'Fiche artisan', () => import('../pages/admin/artisan-detail.js')),
  admin('/admin/artisans', 'Artisans', () => import('../pages/admin/artisans.js')),
  admin('/admin/clients/:id/edit', 'Modifier un client', () => import('../pages/admin/client-edit.js')),
  admin('/admin/clients/:id', 'Fiche client', () => import('../pages/admin/client-detail.js')),
  admin('/admin/clients', 'Clients', () => import('../pages/admin/clients.js')),
  admin('/admin/categories', 'Catégories', () => import('../pages/admin/categories.js')),
  admin('/admin/services', 'Services', () => import('../pages/admin/services.js')),
  admin('/admin/requests/:id', 'Détail de la demande', () => import('../pages/admin/request-detail.js')),
  admin('/admin/requests', 'Demandes', () => import('../pages/admin/requests.js')),
  admin('/admin/reviews', 'Avis', () => import('../pages/admin/reviews.js')),
  admin('/admin/subscriptions', 'Abonnements', () => import('../pages/admin/subscriptions.js')),
  admin('/admin/plans', 'Plans', () => import('../pages/admin/plans.js')),
  admin('/admin/settings', 'Paramètres', () => import('../pages/admin/settings.js')),
  admin('/admin/notifications', 'Notifications', () => import('../pages/admin/notifications.js')),
  admin('/admin/profile', 'Mon profil', () => import('../pages/admin/profile.js')),
  admin('/admin/security', 'Sécurité', () => import('../pages/admin/security.js')),
];

export const notFound = { title: 'Page introuvable', layout: 'public', load: () => import('../pages/not-found.js') };
