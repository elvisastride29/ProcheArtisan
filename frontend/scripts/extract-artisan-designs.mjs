import fs from 'node:fs';
import path from 'node:path';

const srcDir = 'C:/Users/HP/Downloads/ProcheArtisan/Artisan';
const outDir = path.resolve('src/app/features/artisan/templates');
const dumpDir = path.resolve('scripts/_artisan-extract');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(dumpDir, { recursive: true });

const pathMap = {
  'tableau-de-bord': '/artisan/dashboard',
  dashboard: '/artisan/dashboard',
  profile: '/artisan/profile',
  'mon-profil': '/artisan/profile',
  'profil-professionnel': '/artisan/profile',
  services: '/artisan/services',
  'services/add': '/artisan/services',
  achievements: '/artisan/achievements',
  'achievements/add': '/artisan/achievements',
  realisations: '/artisan/achievements',
  requests: '/artisan/requests',
  demandes: '/artisan/requests',
  reviews: '/artisan/reviews',
  avis: '/artisan/reviews',
  zones: '/artisan/locations',
  'zones-intervention': '/artisan/locations',
  notifications: '/artisan/notifications',
  subscription: '/artisan/subscription',
  abonnement: '/artisan/subscription',
  account: '/artisan/account',
  'mon-compte': '/artisan/account',
  security: '/artisan/security',
  securite: '/artisan/security',
  settings: '/artisan/settings',
  parametres: '/artisan/settings',
  deconnexion: '/login',
  logout: '/login',
};

function pretty(html) {
  return html.replace(/></g, '>\n<');
}

function extractBetween(html, startTag, endTag) {
  const start = html.indexOf(startTag);
  const end = html.lastIndexOf(endTag);
  if (start === -1 || end === -1) return null;
  return html.slice(start, end + endTag.length);
}

function angularize(html) {
  html = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  html = html.replace(/\son[a-z]+="[^"]*"/gi, '');
  html = html.replace(/\{\{/g, '{<!-- -->{');
  html = html.replace(
    /<a([^>]*?)data-path="([^"]+)"([^>]*?)href="[^"]*"([^>]*)>/gi,
    (m, a, dp, b, c) => {
      const route = pathMap[dp];
      if (!route) return `<a${a}${b} href="#"${c}>`;
      return `<a${a}${b} routerLink="${route}"${c}>`;
    },
  );
  html = html.replace(
    /<a([^>]*?)href="[^"]*"([^>]*?)data-path="([^"]+)"([^>]*)>/gi,
    (m, a, b, dp, c) => {
      const route = pathMap[dp];
      if (!route) return `<a${a}${b} href="#"${c}>`;
      return `<a${a}${b} routerLink="${route}"${c}>`;
    },
  );
  html = html.replace(/href="#([a-z0-9/_-]+)"/gi, (m, key) => {
    if (key.startsWith('requests/')) {
      return `routerLink="/artisan/requests/${key.split('/')[1]}"`;
    }
    const route = pathMap[key];
    return route ? `routerLink="${route}"` : m;
  });
  html = html.replace(/patternunits=/gi, 'patternUnits=');
  html = html.replace(/preserveaspectratio=/gi, 'preserveAspectRatio=');
  html = html.replace(/viewbox=/gi, 'viewBox=');
  html = html.replace(/clippath=/gi, 'clipPath=');
  html = html.replace(/([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, '$1&#64;$2');
  return html.trim();
}

const files = {
  dashboard: 'artisan_dashboard.html',
  requests: 'demandes_artisan.html',
  requestDetail: 'detail_d_une_demande_artisan.html',
  reviews: 'avis_artisan.html',
  notifications: 'notifications_artisan.html',
  profile: 'mon_profil_professionnel_artisan.html',
  services: 'services_artisan.html',
  locations: 'zones_intervention_artisan.html',
  achievements: 'realisations_artisan.html',
  subscription: 'abonnement_artisan.html',
  account: 'mon_compte_artisan.html',
  settings: 'parametres_artisan.html',
  security: 'securite_artisan.html',
};

const report = [];

for (const [key, file] of Object.entries(files)) {
  const full = path.join(srcDir, file);
  const raw = fs.readFileSync(full, 'utf8');
  const main = extractBetween(raw, '<main', '</main>');
  report.push({
    key,
    file,
    size: raw.length,
    main: main ? main.length : 0,
    hasMain: Boolean(main),
  });
  if (main) {
    const out = pretty(angularize(main));
    fs.writeFileSync(path.join(outDir, `${key}.html`), out);
    fs.writeFileSync(path.join(dumpDir, `${key}-main.html`), pretty(main));
  } else {
    console.error('NO MAIN', file);
  }
}

fs.writeFileSync(path.join(dumpDir, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
