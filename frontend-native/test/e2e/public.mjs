// Pages publiques et authentification. ÉCRIT DES DONNÉES (comptes, message de contact) :
// à lancer uniquement contre une base jetable. Variables : BASE_URL, RESET_TOKEN_CMD.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { harness } from './harness.mjs';

const { page, step, crashes, finish } = await harness();
const stamp = Date.now();
const clientEmail = `e2e.client.${stamp}@example.test`;
const artisanEmail = `e2e.artisan.${stamp}@example.test`;
const PASSWORD = 'Motdepasse123';
const backend = fileURLToPath(new URL('../../../backend', import.meta.url));

const at = (path) => page.waitForURL((url) => url.pathname + url.search === path);
const see = (text) => page.getByText(text).filter({ visible: true }).first().waitFor();
const on = (action) => page.locator(`[data-on-click="${action}"]`).filter({ visible: true }).first();
const change = (action) => page.locator(`[data-on-change="${action}"]`);
const token = () => page.evaluate(() => localStorage.getItem('pa_token'));
const signOut = () => page.evaluate(() => localStorage.clear());
const cards = () => page.locator('main a[href^="/artisans/"]');

await step('Accueil : métiers, artisans et demandes récentes', async () => {
  await page.goto('/');
  await page.locator('[data-on-click="searchCategory-category"]').first().waitFor();
  assert.equal(await page.locator('[data-on-click="searchCategory-category"]').count(), 8);
  await cards().first().waitFor();
  await page.locator('article.home-card').first().waitFor();
  assert.equal(await page.locator('article.home-card').count(), 3);
});
await step('Accueil : la recherche ouvre /search avec ses critères', async () => {
  await page.fill('[data-on-submit="goSearch"] [name=q]', 'plomb');
  await page.press('[data-on-submit="goSearch"] [name=q]', 'Enter');
  await at('/search?q=plomb');
  await cards().first().waitFor();
});
await step('Recherche : filtres dans l’URL, sans reconstruire la page', async () => {
  await page.goto('/search');
  await cards().first().waitFor();
  await page.evaluate(() => { document.querySelector('main').dataset.kept = '1'; });
  await page.locator('[data-on-click="applyQuickCategory-category"]').first().click();
  await page.waitForURL(/category_id=\d+/);
  await on('clearChip-chip.key').waitFor();
  await page.selectOption('[name=sort]', 'rating');
  await page.waitForURL(/sort=rating/);
  assert.equal(await page.locator('main').getAttribute('data-kept'), '1');
  await page.goBack();
  await page.waitForURL((url) => !url.search.includes('sort='));
  assert.equal(await page.locator('[name=sort]').inputValue(), 'featured');
});
await step('Recherche : pagination, aucun résultat, réinitialisation', async () => {
  await page.goto('/search');
  await cards().first().waitFor();
  await on('goPage-page-plus-1').click();
  await at('/search?page=2');
  await page.goto('/search?q=zzzzintrouvable');
  await on('reset').click();
  await at('/search');
  await cards().first().waitFor();
});
await step('Fiche artisan : contenu et demande renvoyée vers la connexion', async () => {
  const name = await cards().first().locator('h3').textContent();
  await cards().first().click();
  await page.waitForURL(/\/artisans\/\d+$/);
  await page.getByRole('heading', { level: 1, name: name.trim() }).waitFor();
  await on('askService').click();
  await page.waitForURL(/\/login\?tab=client&redirect=/);
});
await step('Fiche artisan inexistante : message', async () => {
  await page.goto('/artisans/999999');
  await page.locator('[data-text="error"]').filter({ visible: true }).waitFor();
});
await step('Pages d’information et FAQ', async () => {
  for (const path of ['/devenir-artisan', '/comment-ca-marche', '/a-propos', '/confidentialite', '/conditions']) {
    await page.goto(path);
    await page.locator('h1').first().waitFor();
    assert.equal(await page.getByText('pas encore migrée').count(), 0, path);
  }
  await see('13 septembre 2026');
  await page.goto('/comment-ca-marche');
  await on('toggleFaq-2').click();
  assert.equal(await on('toggleFaq-2').getAttribute('aria-expanded'), 'true');
  assert.equal(await on('toggleFaq-1').getAttribute('aria-expanded'), 'false');
});
await step('Tarifs : formules de l’API', async () => {
  await page.goto('/tarifs');
  await page.locator('.price-card').first().waitFor();
  assert.ok((await page.locator('.price-card').count()) >= 2);
  assert.ok((await page.locator('.price-card .price-check').count()) > 2);
  assert.equal(await page.locator('.price-card.is-featured').count(), 1);
});
await step('Contact : validation puis envoi', async () => {
  await page.goto('/contact');
  await page.click('form button[type=submit]');
  await see('Complétez tous les champs');
  await page.fill('[name=name]', 'Essai E2E');
  await page.fill('[name=email]', clientEmail);
  await page.selectOption('[name=subject]', { index: 1 });
  await page.fill('[name=message]', 'Message de test suffisamment long pour être accepté.');
  await page.click('form button[type=submit]');
  await on('sendAnother').waitFor();
});
await step('Inscription client', async () => {
  await page.goto('/register');
  await page.click('a[href="/register/client"]');
  await page.fill('[name=first_name]', 'Awa');
  await page.fill('[name=last_name]', 'Test');
  await page.fill('[name=email]', clientEmail);
  await page.fill('[name=password]', PASSWORD);
  await page.fill('[name=password_confirmation]', PASSWORD);
  await page.check('[name=accepted]');
  await page.click('form button[type=submit]');
  await at('/client/dashboard');
  assert.ok(await token());
  await signOut();
});
await step('Mot de passe oublié', async () => {
  await page.goto('/mot-de-passe-oublie');
  await page.fill('[name=email]', clientEmail);
  await page.click('form button[type=submit]');
  await on('resend').waitFor();
  await see(clientEmail);
});
await step('Réinitialisation : lien invalide, puis lien valide et nouvelle connexion', async () => {
  await page.goto(`/reinitialiser-mot-de-passe?token=faux&email=${encodeURIComponent(clientEmail)}`);
  await page.locator('[name=password]').waitFor({ state: 'hidden' });
  const reset = execFileSync('php', ['artisan', 'tinker', `--execute=echo Password::broker()->createToken(App\\Models\\User::where('email','${clientEmail}')->first());`], { cwd: backend }).toString().trim();
  await page.goto(`/reinitialiser-mot-de-passe?token=${reset}&email=${encodeURIComponent(clientEmail)}`);
  await page.fill('[name=password]', `${PASSWORD}!`);
  await page.fill('[name=password_confirmation]', `${PASSWORD}!`);
  await page.click('form button[type=submit]');
  await page.locator('[name=password]').waitFor({ state: 'hidden' });
  await page.goto('/login');
  await page.fill('[name=email]', clientEmail);
  await page.fill('[name=password]', `${PASSWORD}!`);
  await page.click('form button[type=submit]');
  await at('/client/dashboard');
  await signOut();
});
await step('Connexion : onglets et affichage du mot de passe', async () => {
  await page.goto('/login?tab=artisan');
  assert.equal(await page.getAttribute('#tab-artisan', 'aria-selected'), 'true');
  await see('Connexion artisan avec Google');
  await page.click('#tab-client');
  await see('Connexion client avec Google');
  assert.ok(await page.locator('form button[type=submit]').isDisabled());
  await on('showPassword-not-showPassword').click();
  assert.equal(await page.getAttribute('[name=password]', 'type'), 'text');
});
await step('Inscription artisan en 5 étapes, avec photo', async () => {
  await page.goto('/register/artisan');
  await page.click('[data-on-submit="nextFromAccount"] button[type=submit]');
  await see('Complétez l’étape 1');
  await page.fill('[name=first_name]', 'Koffi');
  await page.fill('[name=last_name]', 'Essai');
  await page.fill('[name=email]', artisanEmail);
  await page.fill('[name=phone]', '97 00 11 22');
  await page.fill('[name=password]', PASSWORD);
  await page.fill('[name=password_confirmation]', PASSWORD);
  await page.click('[data-on-submit="nextFromAccount"] button[type=submit]');
  await page.fill('[name=display_name]', 'Atelier E2E');
  await page.selectOption('[name=category_id]', { label: 'Plomberie' });
  await page.fill('[name=description]', 'Artisan de test avec une description assez longue.');
  await page.click('[data-on-submit="nextFromActivity"] button[type=submit]');
  await on('nextFromServices').click();
  await see('Sélectionnez au moins un service');
  await change('toggleService-s.id').first().check();
  await page.fill('[name=customService]', 'Débouchage express');
  await page.press('[name=customService]', 'Enter');
  await see('Débouchage express');
  await on('nextFromServices').click();
  await on('toggleDistrict-d').click();
  await page.click('[data-on-submit="nextFromZone"] button[type=submit]');
  await change('onPhoto-event').setInputFiles(fileURLToPath(new URL('../../assets/electricienne.jpg', import.meta.url)));
  await see('Atelier E2E');
  await see('+97 00 11 22'.slice(1));
  await on('submit').click();
  await see('Veuillez accepter');
  await page.check('[name=accepted]');
  await on('submit').click();
  await on('goDashboard').waitFor();
  const auth = { Authorization: `Bearer ${await token()}`, Accept: 'application/json' };
  const read = async (path) => (await page.request.get(`/api/artisan/${path}`, { headers: auth })).json();
  const { profile } = await read('profile');
  assert.equal(profile.display_name, 'Atelier E2E');
  assert.ok(profile.photo_url, 'photo absente');
  assert.equal((await read('services')).services.length, 1);
  assert.equal((await read('locations')).locations.length, 1);
  await on('goDashboard').click();
  await page.waitForURL(/\/artisan\//);
  await signOut();
});
await step('Rendu : classes et liaisons conditionnelles', async () => {
  await page.goto('/search');
  await cards().first().waitFor();
  assert.ok(await page.locator('[data-bind="checked:not-city"]').isChecked(), '« Tout le Bénin » coché');
  await page.goto('/register/artisan');
  const bar = page.locator('[data-bind="style.width:step-percent"]');
  await bar.waitFor();
  assert.equal(await bar.evaluate((node) => node.style.width), '20%');
  await page.goto('/tarifs');
  await on('toggleFaq-2').click();
  const turned = on('toggleFaq-2').locator('.rotate-180');
  await turned.waitFor();
  assert.notEqual(await turned.evaluate((node) => getComputedStyle(node).transform), 'none');
  await page.goto('/');
  const avatar = page.locator('.-space-x-2 img').first();
  await avatar.waitFor();
  await page.waitForFunction(() => [...document.querySelectorAll('.-space-x-2 img')].every((img) => img.complete && img.naturalWidth >= 8));
});
await step('Google : bouton, erreur, code incomplet et échange', async () => {
  await page.goto('/register/client');
  let asked = '';
  await page.route('**/api/auth/google/redirect*', (route) => { asked = route.request().url(); return route.fulfill({ body: 'ok' }); });
  await page.click('[data-google] button');
  await page.waitForURL(/google\/redirect/);
  assert.match(asked, /role=client&intent=register/);
  await page.goto('/auth/google/callback?error=Refus%20Google');
  await see('Refus Google');
  await page.goto('/auth/google/callback');
  await see('Réponse Google incomplète');
  await page.route('**/api/auth/google/exchange', (route) => route.fulfill({ status: 422, contentType: 'application/json', body: '{"message":"expiré"}' }));
  await page.goto(`/auth/google/callback?exchange=${'a'.repeat(64)}`);
  await see('Impossible de récupérer votre session');
});
await step('Mobile : aucun débordement horizontal, filtres de recherche', async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/search', '/tarifs', '/contact', '/devenir-artisan', '/comment-ca-marche', '/a-propos', '/confidentialite', '/login', '/register', '/register/client', '/register/artisan', '/mot-de-passe-oublie']) {
    await page.goto(path);
    await page.locator('main').first().waitFor();
    await page.waitForLoadState('networkidle');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `débordement : ${path}`);
  }
  await page.goto('/search');
  await on('filtersOpen-true').click();
  await on('filtersOpen-false').waitFor();
});
await step('Aucune erreur JavaScript', async () => assert.deepEqual(crashes, []));
await finish();
