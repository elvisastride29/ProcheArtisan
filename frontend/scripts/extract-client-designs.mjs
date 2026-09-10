import fs from 'node:fs';
import path from 'node:path';

const srcDir = path.resolve('Client');
const outDir = path.resolve('src/app/features/client/templates');
fs.mkdirSync(outDir, { recursive: true });

const pathMap = {
  'tableau-de-bord': '/client/dashboard',
  'rechercher-un-artisan': '/client/search',
  'mes-demandes': '/client/requests',
  'mes-avis': '/client/reviews',
  notifications: '/client/notifications',
  'mon-profil': '/client/profile',
  parametres: '/client/settings',
  securite: '/client/security',
  deconnexion: '/login',
};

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
  html = html.replace(/href="#\/client\/([^"]+)"/g, 'routerLink="/client/$1"');
  html = html.replace(/href="\/client\/([^"]+)"/g, 'routerLink="/client/$1"');
  html = html.replace(/patternunits=/gi, 'patternUnits=');
  html = html.replace(/preserveaspectratio=/gi, 'preserveAspectRatio=');
  html = html.replace(/viewbox=/gi, 'viewBox=');
  html = html.replace(/([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, '$1&#64;$2');
  return html.trim();
}

const files = {
  dashboard: 'tableau_de_bord_client.html',
  search: 'recherche_artisan_espace_client.html',
  results: 'resultats_de_recherche_espace_client.html',
  artisan: 'profil_public_artisan_client.html',
  newRequest: 'nouvelle_demande_espace_client.html',
  requests: 'mes_demandes_client.html',
  requestDetail: 'detail_d_une_demande_espace_client.html',
  reviews: 'mes_avis_espace_client.html',
  notifications: 'notifications_client.html',
  settings: 'parametres_espace_client.html',
};

for (const [key, file] of Object.entries(files)) {
  const raw = fs.readFileSync(path.join(srcDir, file), 'utf8');
  const main = extractBetween(raw, '<main', '</main>');
  if (!main) {
    console.log('NO MAIN', key);
    continue;
  }
  fs.writeFileSync(path.join(outDir, `${key}.html`), angularize(main));
  console.log(key, angularize(main).length);
}
