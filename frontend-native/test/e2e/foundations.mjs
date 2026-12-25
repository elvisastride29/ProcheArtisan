// Vérification des fondations dans un navigateur. Prérequis : API Laravel, « npm start », données de démo.
// Playwright est emprunté à ../frontend le temps de la migration.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { chromium } = createRequire(new URL('../../../frontend/package.json', import.meta.url))('@playwright/test');
const BASE = process.env.BASE_URL || 'http://localhost:4300';
const PASSWORD = process.env.DEMO_PASSWORD || 'password';

const channel = process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : undefined);
const browser = await chromium.launch({ channel });
const context = await browser.newContext({ baseURL: BASE, viewport: { width: 1280, height: 800 } });
const page = await context.newPage();
page.setDefaultTimeout(15_000);
const crashes = [];
const apiCalls = [];
page.on('pageerror', (error) => crashes.push(error.message));
page.on('request', (request) => request.url().includes('/api/') && apiCalls.push(`${request.method()} ${new URL(request.url()).pathname}`));

let failures = 0;
const step = async (name, run) => {
  try {
    await run();
    console.log(`OK     ${name}`);
  } catch (error) {
    failures += 1;
    console.log(`ÉCHEC  ${name}\n       ${error.message.split('\n')[0]}`);
  }
};

const heading = (name) => page.getByRole('heading', { name, level: 1 }).waitFor();
const at = (path) => page.waitForURL((url) => url.pathname + url.search === path);
const mark = () => page.evaluate(() => { window.__marker = 1; });
const stillLoaded = async () => assert.equal(await page.evaluate(() => window.__marker), 1, 'la page a été rechargée');
const token = () => page.evaluate(() => localStorage.getItem('pa_token'));
const login = async (email, password = PASSWORD) => {
  await page.fill('[name=email]', email);
  await page.fill('[name=password]', password);
  await page.click('form button[type=submit]');
};
const logout = async () => {
  await page.click('aside [data-logout]');
  await at('/login');
};

await step('API : métiers chargés depuis Laravel', async () => {
  await page.goto('/');
  await page.locator('[data-on-click="searchCategory-category"]').first().waitFor();
});
await step('SPA : liens sans rechargement, URL et titre mis à jour', async () => {
  await mark();
  await page.click('header nav >> text=Tarifs');
  await at('/tarifs');
  await page.locator('[data-on-click="toggleFaq-1"]').waitFor();
  assert.match(await page.title(), /^Tarifs/);
  await page.click('header nav >> text=Contact');
  await at('/contact');
  await stillLoaded();
});
await step('Historique : précédent et suivant', async () => {
  await page.goBack();
  await at('/tarifs');
  await page.locator('[data-on-click="toggleFaq-1"]').waitFor();
  await page.goBack();
  await at('/');
  await page.goForward();
  await at('/tarifs');
  await page.locator('[data-on-click="toggleFaq-1"]').waitFor();
  await stillLoaded();
});
await step('Accès direct : paramètres, query et page 404', async () => {
  await page.goto('/tarifs/?from=test');
  await page.locator('.price-card').first().waitFor();
  await page.goto('/nimporte/quoi');
  await heading('Page introuvable');
  assert.equal((await page.request.get('/fichier-absent.js')).status(), 404);
});
await step('Route privée sans session : redirection vers la connexion', async () => {
  await page.goto('/client/requests/3');
  await at('/login?redirect=%2Fclient%2Frequests%2F3');
});
await step('Connexion refusée : message de Laravel affiché', async () => {
  await login('client1@procheartisan.test', 'mauvais-mot-de-passe');
  await page.getByText('Identifiants incorrects').waitFor();
  assert.equal(await token(), null);
});
await step('Sanctum : connexion client par jeton, sans cookie ni CSRF, redirection respectée', async () => {
  await mark();
  await login('client1@procheartisan.test');
  await at('/client/requests/3');
  assert.ok(await token());
  assert.equal((await context.cookies(BASE)).length, 0, 'aucun cookie attendu');
  assert.ok(!apiCalls.some((call) => call.includes('csrf')));
  await stillLoaded();
});
await step('Session conservée après rechargement (/auth/me)', async () => {
  const from = apiCalls.length;
  await page.reload();
  await page.locator('[data-view] h1').first().waitFor();
  assert.ok(apiCalls.slice(from).includes('GET /api/auth/me'));
});
await step('Rôles : un client n’accède ni à l’admin, ni à l’artisan, ni à la connexion', async () => {
  for (const path of ['/admin/dashboard', '/artisan/dashboard', '/login', '/client']) {
    await page.goto(path);
    await at('/client/dashboard');
  }
});
await step('Layout conservé entre deux pages d’un espace, menu actif', async () => {
  await page.locator('aside').waitFor();
  await page.evaluate(() => { document.querySelector('aside').dataset.kept = '1'; });
  await page.click('aside >> text=Mes avis');
  await at('/client/reviews');
  assert.equal(await page.locator('aside').getAttribute('data-kept'), '1');
  assert.equal(await page.locator('aside a[aria-current=page]').getAttribute('href'), '/client/reviews');
});
await step('Déconnexion : jeton révoqué côté Laravel', async () => {
  const old = await token();
  await logout();
  assert.equal(await token(), null);
  const me = await page.request.get('/api/auth/me', { headers: { Authorization: `Bearer ${old}`, Accept: 'application/json' } });
  assert.equal(me.status(), 401);
});
await step('Jeton invalide : session effacée et retour à la connexion', async () => {
  await page.evaluate(() => {
    localStorage.setItem('pa_token', '0|invalide');
    localStorage.setItem('pa_user', JSON.stringify({ role: 'client', first_name: 'X', last_name: 'Y' }));
  });
  await page.goto('/client/dashboard');
  await at('/login?redirect=%2Fclient%2Fdashboard');
  assert.equal(await token(), null);
});
await step('Espace artisan : connexion et signal de présence', async () => {
  await page.goto('/login');
  const beat = page.waitForRequest((request) => request.url().endsWith('/api/auth/heartbeat'));
  await login('artisan1@procheartisan.test');
  await page.waitForURL(/\/artisan\//);
  await beat;
  await logout();
});
await step('Espace administrateur : connexion et recherche', async () => {
  await login('admin@procheartisan.test');
  await at('/admin/dashboard');
  await page.fill('[data-search] input', 'koffi');
  await page.press('[data-search] input', 'Enter');
  await at('/admin/artisans?q=koffi');
});
await step('Expiration en cours de navigation (401) : retour à la connexion', async () => {
  await page.evaluate(() => localStorage.setItem('pa_token', '0|invalide'));
  await page.click('aside >> text=Clients');
  await at('/login?redirect=%2Fadmin%2Fclients');
});
await step('Panne réseau : message sur la recherche, puis rétablissement', async () => {
  await page.route('**/api/artisans?*', (route) => route.abort());
  await page.goto('/search');
  await page.getByText('Connexion au serveur impossible').waitFor();
  await page.unroute('**/api/artisans?*');
  await page.reload();
  await page.locator('main a[href^="/artisans/"]').first().waitFor();
});
await step('Maintenance (503 simulé)', async () => {
  await page.route('**/api/catalog/categories', (route) => route.fulfill({ status: 503, contentType: 'application/json', body: '{"message":"Maintenance"}' }));
  await page.goto('/');
  await at('/maintenance');
  await page.unroute('**/api/catalog/categories');
});
await step('Composants : modale et notification', async () => {
  await page.goto('/_composants');
  await page.click('[data-modal]');
  await page.click('dialog >> text=Confirmer');
  await page.locator('.pa-toast', { hasText: 'Confirmé.' }).waitFor();
});
await step('Identité visuelle : couleur et police reprises', async () => {
  const style = await page.locator('[data-modal]').evaluate((el) => [getComputedStyle(el).backgroundColor, getComputedStyle(el).fontFamily]);
  assert.equal(style[0], 'rgb(0, 106, 66)');
  assert.match(style[1], /Plus Jakarta Sans/);
});
await step('Mobile : menu et absence de débordement', async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.click('[data-menu-toggle]');
  await page.click('[data-menu] >> text=À propos');
  await at('/a-propos');
  await page.locator('[data-menu]').waitFor({ state: 'hidden' });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

if (process.env.SHOTS) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await page.locator('[data-on-click="searchCategory-category"]').first().waitFor();
  await page.screenshot({ path: `${process.env.SHOTS}/accueil.png` });
  await page.goto('/_composants');
  await page.screenshot({ path: `${process.env.SHOTS}/composants.png` });
}

await step('Aucune erreur JavaScript', async () => assert.deepEqual(crashes, []));
await browser.close();
console.log(failures ? `\n${failures} échec(s)` : '\nTout est vert');
process.exit(failures ? 1 : 0);
