import fs from 'node:fs';
import path from 'node:path';

const srcDir = path.resolve('Admin');
const outDir = path.resolve('src/app/features/admin/templates');
const dumpDir = path.resolve('scripts/_admin-extract');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(dumpDir, { recursive: true });

const pathMap = {
  'tableau-de-bord': '/admin/dashboard',
  tableau_de_bord: '/admin/dashboard',
  statistiques: '/admin/statistics',
  artisans: '/admin/artisans',
  'artisans-en-attente': '/admin/artisans/pending',
  artisans_en_attente: '/admin/artisans/pending',
  'artisans-suspendus': '/admin/artisans/suspended',
  artisans_suspendus: '/admin/artisans/suspended',
  clients: '/admin/clients',
  'liste-des-clients': '/admin/clients',
  liste_des_clients: '/admin/clients',
  categories: '/admin/categories',
  services: '/admin/services',
  demandes: '/admin/requests',
  avis: '/admin/reviews',
  abonnements: '/admin/subscriptions',
  plans: '/admin/plans',
  notifications: '/admin/notifications',
  parametres: '/admin/settings',
  profil: '/admin/profile',
  'mon-profil': '/admin/profile',
  securite: '/admin/security',
  deconnexion: '/login',
};

function pretty(html) {
  return html
    .replace(/></g, '>\n<')
    .replace(/\s{2,}/g, (s) => (s.includes('\n') ? s : ' '));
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
  html = html.replace(/href="#\/admin\/([^"]+)"/g, 'routerLink="/admin/$1"');
  html = html.replace(/href="\/admin\/([^"]+)"/g, (_, p) => {
    const map = {
      dashboard: '/admin/dashboard',
      'tableau-de-bord': '/admin/dashboard',
      statistiques: '/admin/statistics',
      artisans: '/admin/artisans',
      'artisans/pending': '/admin/artisans/pending',
      'artisans/en-attente': '/admin/artisans/pending',
      'artisans/suspended': '/admin/artisans/suspended',
      'artisans/suspendus': '/admin/artisans/suspended',
      clients: '/admin/clients',
      categories: '/admin/categories',
      services: '/admin/services',
      demandes: '/admin/requests',
      requests: '/admin/requests',
      avis: '/admin/reviews',
      reviews: '/admin/reviews',
      abonnements: '/admin/subscriptions',
      subscriptions: '/admin/subscriptions',
      plans: '/admin/plans',
      notifications: '/admin/notifications',
      parametres: '/admin/settings',
      settings: '/admin/settings',
      profil: '/admin/profile',
      profile: '/admin/profile',
      securite: '/admin/security',
      security: '/admin/security',
    };
    return `routerLink="${map[p] || '/admin/' + p}"`;
  });
  html = html.replace(/patternunits=/gi, 'patternUnits=');
  html = html.replace(/preserveaspectratio=/gi, 'preserveAspectRatio=');
  html = html.replace(/viewbox=/gi, 'viewBox=');
  html = html.replace(/([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, '$1&#64;$2');
  return html.trim();
}

const files = {
  dashboard: 'tableau_de_bord_administrateur.html',
  statistics: 'statistiques_administrateur.html',
  artisans: 'artisans_administrateur.html',
  artisansPending: 'artisans_en_attente_administrateur.html',
  artisansSuspended: 'artisans_suspendus_administrateur.html',
  artisanDetail: 'detail_artisan_administrateur.html',
  clients: 'liste_des_clients_administrateur.html',
  clientDetail: 'detail_client_administrateur.html',
  clientEdit: 'modifier_un_client_administrateur.html',
  categories: 'categories_administrateur.html',
  services: 'services_administrateur.html',
  requests: 'demandes_administrateur.html',
  requestDetail: 'detail_demande_administrateur.html',
  reviews: 'avis_administrateur.html',
  subscriptions: 'abonnements_espace_administrateur.html',
  notifications: 'notifications_administrateur.html',
  settings: 'parametres_administrateur.html',
  profile: 'profil_administrateur.html',
  security: 'securite_administrateur.html',
};

const report = [];

for (const [key, file] of Object.entries(files)) {
  const raw = fs.readFileSync(path.join(srcDir, file), 'utf8');
  const aside = extractBetween(raw, '<aside', '</aside>');
  const header = extractBetween(raw, '<header', '</header>');
  const main = extractBetween(raw, '<main', '</main>');
  const hrefs = [...raw.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  const dataPaths = [...raw.matchAll(/data-path="([^"]+)"/g)].map((m) => m[1]);
  report.push({
    key,
    file,
    aside: aside ? aside.length : 0,
    header: header ? header.length : 0,
    main: main ? main.length : 0,
    hrefs: [...new Set(hrefs)].slice(0, 40),
    dataPaths: [...new Set(dataPaths)],
  });
  if (main) {
    const out = pretty(angularize(main));
    fs.writeFileSync(path.join(outDir, `${key}.html`), out);
    fs.writeFileSync(path.join(dumpDir, `${key}-main.html`), pretty(main));
  }
  if (key === 'statistics') {
    if (aside) fs.writeFileSync(path.join(dumpDir, 'aside.html'), pretty(angularize(aside)));
    if (header) fs.writeFileSync(path.join(dumpDir, 'header.html'), pretty(angularize(header)));
  }
}

fs.writeFileSync(path.join(dumpDir, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
