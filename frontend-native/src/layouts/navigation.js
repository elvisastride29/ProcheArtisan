// [chemin, icône, libellé, correspondance exacte, badge : true = non lues, ou nom d’un compteur]
export const spaces = {
  client: {
    label: 'Espace client',
    role: 'Client',
    action: ['/client/requests/new', 'Nouvelle demande'],
    sections: [
      ['Vue d’ensemble', [['/client/dashboard', 'dashboard', 'Tableau de bord', true]]],
      ['Mon activité', [
        ['/client/search', 'search', 'Rechercher un artisan'],
        ['/client/requests/new', 'add_circle', 'Publier une demande'],
        ['/client/requests', 'assignment', 'Mes demandes', true],
        ['/client/reviews', 'star', 'Mes avis'],
      ]],
      ['Système', [['/client/notifications', 'notifications', 'Notifications', false, true]]],
    ],
    account: [
      ['/client/profile', 'account_circle', 'Mon profil'],
      ['/client/settings', 'settings', 'Paramètres'],
      ['/client/security', 'lock', 'Sécurité'],
    ],
  },
  artisan: {
    label: 'Espace artisan',
    role: 'Artisan',
    sections: [
      ['Vue d’ensemble', [['/artisan/dashboard', 'dashboard', 'Tableau de bord', true]]],
      ['Mon activité', [
        ['/artisan/profile', 'person', 'Mon profil'],
        ['/artisan/services', 'handyman', 'Mes services'],
        ['/artisan/achievements', 'photo_library', 'Réalisations'],
        ['/artisan/requests/available', 'travel_explore', 'Demandes disponibles', false, 'available'],
        ['/artisan/requests', 'assignment', 'Mes demandes', true, 'pending'],
        ['/artisan/reviews', 'star', 'Avis'],
        ['/artisan/locations', 'location_on', 'Zones d’intervention'],
      ]],
      ['Abonnement', [['/artisan/subscription', 'card_membership', 'Mon abonnement', false, 'subscription']]],
      ['Système', [
        ['/artisan/notifications', 'notifications', 'Notifications', false, true],
      ]],
    ],
    account: [
      ['/artisan/account', 'account_circle', 'Mon compte'],
      ['/artisan/security', 'lock', 'Sécurité'],
      ['/artisan/settings', 'settings', 'Paramètres'],
    ],
  },
  admin: {
    label: 'Administration',
    role: 'Super-Admin',
    search: '/admin/artisans',
    searchPlaceholder: 'Rechercher artisan, client, service...',
    status: 'Système opérationnel (Cotonou / Bénin)',
    sections: [
      ['Vue d’ensemble', [['/admin/dashboard', 'dashboard', 'Tableau de bord', true]]],
      ['Utilisateurs', [
        ['/admin/artisans', 'engineering', 'Artisans', false, 'pending-artisans'],
        ['/admin/clients', 'group', 'Clients'],
      ]],
      ['Catalogue', [
        ['/admin/categories', 'category', 'Catégories'],
        ['/admin/services', 'handyman', 'Services'],
      ]],
      ['Activité', [
        ['/admin/requests', 'assignment', 'Demandes', false, 'requests'],
        ['/admin/reviews', 'star', 'Avis', false, 'reviews'],
      ]],
      ['Abonnements', [
        ['/admin/subscriptions', 'card_membership', 'Abonnements'],
        ['/admin/plans', 'loyalty', 'Plans'],
      ]],
      ['Analyse', [['/admin/statistics', 'query_stats', 'Statistiques']]],
      ['Système', [
        ['/admin/notifications', 'notifications', 'Notifications', false, true],
        ['/admin/settings', 'settings', 'Paramètres'],
      ]],
    ],
    account: [
      ['/admin/profile', 'account_circle', 'Mon profil'],
      ['/admin/security', 'lock', 'Sécurité'],
    ],
  },
};
