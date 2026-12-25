/** Seeded demo accounts (password: password). */
export const USERS = {
  admin: {
    email: 'admin@procheartisan.test',
    password: 'password',
    role: 'admin' as const,
    home: '/admin/dashboard',
  },
  client: {
    email: 'client1@procheartisan.test',
    password: 'password',
    role: 'client' as const,
    home: '/client/dashboard',
  },
  artisan: {
    email: 'artisan1@procheartisan.test',
    password: 'password',
    role: 'artisan' as const,
    home: '/artisan/dashboard',
  },
  plombierPremium: {
    email: 'plombier.premium.a@procheartisan.test',
    password: 'password',
    role: 'artisan' as const,
    home: '/artisan/dashboard',
  },
  plombierGratuit: {
    email: 'plombier.gratuit@procheartisan.test',
    password: 'password',
    role: 'artisan' as const,
    home: '/artisan/dashboard',
  },
} as const;

export type DemoUser = (typeof USERS)[keyof typeof USERS];
