import fs from 'node:fs';
import path from 'node:path';

const srcDir = path.resolve('Public');
const outDir = path.resolve('src/app/features/public/templates');
fs.mkdirSync(outDir, { recursive: true });

const pathMap = {
  accueil: '/',
  'trouver-un-artisan': '/search',
  'trouver_un_artisan': '/search',
  'comment-ca-marche': '/comment-ca-marche',
  'comment_a_marche': '/comment-ca-marche',
  'devenir-artisan': '/devenir-artisan',
  connexion: '/login',
  login: '/login',
  'inscription-choix': '/register',
  register: '/register',
  'register-client': '/register/client',
  'inscription-client': '/register/client',
  'register-artisan': '/register/artisan',
  'inscription-artisan': '/register/artisan',
  contact: '/contact',
  'a-propos': '/a-propos',
  about: '/a-propos',
  'centre-d-aide': '/comment-ca-marche',
  'conditions-d-utilisation': '/a-propos',
  'conditions-utilisation': '/a-propos',
  terms: '/a-propos',
  'politique-de-confidentialite': '/a-propos',
  'politique-confidentialite': '/a-propos',
  privacy: '/a-propos',
};

function routeFor(dataPath) {
  return pathMap[dataPath] ?? null;
}

function angularize(html) {
  html = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  html = html.replace(/\son[a-z]+="[^"]*"/gi, '');
  html = html.replace(/\{\{/g, '{<!-- -->{');

  html = html.replace(
    /<a([^>]*?)data-path="([^"]+)"([^>]*?)href="[^"]*"([^>]*)>/gi,
    (m, a, dp, b, c) => {
      const route = routeFor(dp);
      if (!route) return `<a${a}data-path="${dp}"${b}href="${route || '#'}"${c}>`;
      return `<a${a}${b} routerLink="${route}"${c}>`;
    },
  );
  html = html.replace(
    /<a([^>]*?)href="[^"]*"([^>]*?)data-path="([^"]+)"([^>]*)>/gi,
    (m, a, b, dp, c) => {
      const route = routeFor(dp);
      if (!route) return m;
      return `<a${a}${b} routerLink="${route}"${c}>`;
    },
  );

  html = html.replace(/patternunits=/gi, 'patternUnits=');
  html = html.replace(/preserveaspectratio=/gi, 'preserveAspectRatio=');
  html = html.replace(/viewbox=/gi, 'viewBox=');
  html = html.replace(/clippath=/gi, 'clipPath=');
  html = html.replace(/clip-path=/gi, 'clip-path=');
  html = html.replace(/stroke-width=/gi, 'stroke-width=');
  html = html.replace(/\s+/g, (s) => (s.includes('\n') ? s : s));
  return html.trim();
}

function extractBetween(html, startTag, endTag) {
  const start = html.indexOf(startTag);
  const end = html.lastIndexOf(endTag);
  if (start === -1 || end === -1) return null;
  return html.slice(start, end + endTag.length);
}

function extractHeader(html) {
  return extractBetween(html, '<header', '</header>');
}

function extractMain(html) {
  return extractBetween(html, '<main', '</main>');
}

function extractFooter(html) {
  return extractBetween(html, '<footer', '</footer>');
}

const files = {
  home: 'accueil_procheartisan.html',
  search: 'trouver_un_artisan.html',
  artisan: 'profil_public_artisan.html',
  login: 'connexion.html',
  registerChoice: 'inscription_choix_du_profil.html',
  registerClient: 'inscription_client.html',
  registerArtisan: 'inscription_artisan.html',
  become: 'devenir_artisan.html',
  how: 'comment_a_marche.html',
  about: 'a_propos.html',
  contact: 'contact.html',
};

const accueil = fs.readFileSync(path.join(srcDir, files.home), 'utf8');
fs.writeFileSync(path.join(outDir, '_header.html'), angularize(extractHeader(accueil)));
fs.writeFileSync(path.join(outDir, '_footer.html'), angularize(extractFooter(accueil)));

for (const [key, file] of Object.entries(files)) {
  const raw = fs.readFileSync(path.join(srcDir, file), 'utf8');
  const header = extractHeader(raw);
  const main = extractMain(raw);
  const footer = extractFooter(raw);
  const parts = [];
  if (['registerChoice', 'registerClient', 'registerArtisan'].includes(key) && header) {
    parts.push(header);
  }
  if (main) parts.push(main);
  if (['registerChoice', 'registerClient', 'registerArtisan'].includes(key) && footer) {
    parts.push(footer);
  }
  fs.writeFileSync(path.join(outDir, `${key}.html`), angularize(parts.join('\n')));
  console.log(key, 'chars', angularize(parts.join('\n')).length);
}
