// Espace client. ÉCRIT DES DONNÉES (compte, demandes, messages, fichiers) :
// à lancer uniquement contre une base jetable avec les données de démo. Variable : BASE_URL.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { harness } from './harness.mjs';

const { BASE, browser, page, crashes, step, finish } = await harness();
const stamp = Date.now();
const email = `e2e.espace.${stamp}@example.test`;
let password = 'Motdepasse123';
const backend = fileURLToPath(new URL('../../../backend', import.meta.url));

const at = (path) => page.waitForURL((url) => url.pathname + url.search === path);
const see = (text) => page.getByText(text).filter({ visible: true }).first().waitFor();
const button = (name) => page.getByRole('button', { name }).filter({ visible: true }).first();
const unexpected = [];
page.on('response', (response) => response.status() >= 500 && unexpected.push(`${response.status()} ${response.url()}`));

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAUklEQVR4nO3PAQ0AAAjDMMC/56ODkE7C0knTHZ0DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4L0FGh4Bfzq6Qh4AAAAASUVORK5CYII=', 'base64');
// Une seconde de silence, en WAV valide (Laravel vérifie le contenu).
function wav() {
  const data = 8000;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + data, 4);
  header.write('WAVEfmt ', 8);
  [[16, 16, 4], [20, 1, 2], [22, 1, 2], [24, 8000, 4], [28, 8000, 4], [32, 1, 2], [34, 8, 2], [40, data, 4]].forEach(([at, value, size]) => header.writeUIntLE(value, at, size));
  header.write('data', 36);
  return Buffer.concat([header, Buffer.alloc(data, 128)]);
}
const photo = (name) => ({ name, mimeType: 'image/png', buffer: PNG });

await step('Inscription puis tableau de bord vide', async () => {
  await page.goto('/register/client');
  await page.fill('[name=first_name]', 'Eva');
  await page.fill('[name=last_name]', 'Espace');
  await page.fill('[name=email]', email);
  await page.fill('[name=phone]', '97000000');
  await page.fill('[name=password]', password);
  await page.fill('[name=password_confirmation]', password);
  const terms = page.locator('main input[type=checkbox]').first();
  if (await terms.count()) await terms.check();
  await page.press('[name=password_confirmation]', 'Enter');
  await page.waitForURL(/\/client\/dashboard/);
  await see('Bonjour, Eva');
});

await step('Recherche : saisie conservée, filtres dans l’URL', async () => {
  await page.goto('/client/search');
  await page.locator('a[href^="/client/artisans/"]').first().waitFor();
  await page.evaluate(() => { document.querySelector('[data-view]').dataset.kept = '1'; });
  const field = page.locator('[data-view] input[type=text], [data-view] input[type=search], [data-view] input:not([type])').first();
  await field.pressSequentially('plomb');
  assert.equal(await field.inputValue(), 'plomb');
  await field.press('Enter');
  await page.waitForURL(/q=plomb/);
  assert.equal(await page.locator('[data-view]').getAttribute('data-kept'), '1');
});

await step('Fiche artisan puis demande directe avec photo', async () => {
  await page.goto('/client/search');
  await page.locator('a[href^="/client/artisans/"]').first().click();
  await page.waitForURL(/\/client\/artisans\/\d+$/);
  await page.locator('h1').first().waitFor();
  const id = page.url().match(/(\d+)$/)[1];
  await page.goto(`/client/requests/new?artisan=${id}`);
  await see('RÉCAPITULATIF');
  await button(/Envoyer la demande/).click();
  await see('Complétez les champs obligatoires');
  await page.getByPlaceholder('Ex. Fuite sous').fill(`Demande directe ${stamp}`);
  await page.locator('textarea').first().fill('Une prise ne fonctionne plus.');
  await page.locator('input[type=file][multiple]').setInputFiles([photo('a.png'), photo('b.png')]);
  await see('2 / 5');
  await button(/Envoyer la demande/).click();
  await see(`Demande directe ${stamp}`);
  assert.equal(await page.getByPlaceholder('Ex. Fuite sous').count(), 0);
});

await step('Demande ouverte : métier puis service, audio importé', async () => {
  await page.goto('/client/requests/new');
  const selects = page.locator('[data-view] select');
  await selects.first().locator('option').nth(1).waitFor({ state: 'attached' });
  await selects.first().selectOption({ index: 1 });
  await selects.nth(1).locator('option').nth(1).waitFor({ state: 'attached' });
  await selects.nth(1).selectOption({ index: 1 });
  await page.getByPlaceholder('Ex. Fuite sous').fill(`Demande ouverte ${stamp}`);
  await page.locator('textarea').first().fill('Besoin publié pour les artisans.');
  const city = page.locator('[data-view] label:has-text("Ville") input').first();
  await city.fill('Cotonou');
  await page.locator('input[type=file][accept^="audio"]').setInputFiles({ name: 'note.wav', mimeType: 'audio/wav', buffer: wav() });
  await page.locator('[data-keep=recorder] audio').waitFor();
  await button(/Publier|Envoyer/).click();
  await see(`Demande ouverte ${stamp}`);
});

await step('Mes demandes : filtre texte, détail au clic, messagerie', async () => {
  await page.goto('/client/requests');
  await see(`Demande directe ${stamp}`);
  const filter = page.getByPlaceholder('Rechercher une demande');
  await filter.pressSequentially('directe');
  await page.getByText(`Demande ouverte ${stamp}`).waitFor({ state: 'detached' });
  await page.getByText(`Demande directe ${stamp}`).filter({ visible: true }).first().click();
  await page.waitForURL(/\/client\/requests\/\d+$/);
  const box = page.getByPlaceholder('Message');
  await box.fill('Bonjour, êtes-vous disponible ?');
  await button('Envoyer').click();
  await see('Bonjour, êtes-vous disponible ?');
  await page.waitForFunction(() => document.querySelector('[data-keep=chat] textarea').value === '');
  await page.locator('[data-keep=chat] input[accept^="image"]').setInputFiles(photo('c.png'));
  await see('c.png');
  await button('Envoyer').click();
  await page.locator('[data-keep=chat] article img').waitFor();
  // La saisie en cours résiste au rafraîchissement périodique (2 s).
  await box.fill('brouillon');
  await page.waitForTimeout(4500);
  assert.equal(await box.inputValue(), 'brouillon');
  assert.ok(await box.evaluate((node) => node === document.activeElement));
});

await step('Détail : annulation confirmée en deux temps', async () => {
  await page.getByPlaceholder('Motif d’annulation').fill('Test terminé');
  await button(/Annuler la demande/).click();
  await button(/Confirmer/).click();
  await see('Cette demande a été annulée.');
});

await step('Mes demandes : annulation depuis la liste, sans ouvrir le détail', async () => {
  await page.goto('/client/requests');
  await see(`Demande ouverte ${stamp}`);
  await page.locator('tr, article, li').filter({ hasText: `Demande ouverte ${stamp}` }).filter({ visible: true }).first().locator('button[data-click]').last().click();
  assert.equal(new URL(page.url()).pathname, '/client/requests');
  await button('Oui, annuler').click();
  await see('Votre demande a été annulée.');
});

await step('Notifications et avis : pages utilisables', async () => {
  await page.goto('/client/notifications');
  await page.locator('h1').first().waitFor();
  await page.goto('/client/reviews');
  await page.locator('h1').first().waitFor();
});

await step('Avis après une prestation terminée', async () => {
  // La prestation est clôturée côté serveur : c'est normalement l'artisan qui le fait.
  const title = `Avis ${stamp}`;
  await page.goto('/client/requests/new?artisan=1');
  await see('RÉCAPITULATIF');
  await page.getByPlaceholder('Ex. Fuite sous').fill(title);
  await page.locator('textarea').first().fill('Travail à évaluer.');
  await button(/Envoyer la demande/).click();
  await see(title);
  const id = execFileSync('php', ['artisan', 'tinker', `--execute=$r = App\\Models\\ServiceRequest::where('title', '${title}')->firstOrFail(); $r->update(['status' => 'completed', 'completed_at' => now()]); echo $r->id;`], { cwd: backend }).toString().trim().split('\n').pop();
  await page.goto(`/client/requests/${id}`);
  const comment = page.locator('[data-view] textarea:not([placeholder=Message])').first();
  await comment.waitFor();
  await comment.fill('Très bon travail.');
  await button(/avis/i).click();
  await comment.waitFor({ state: 'detached' });
  await page.goto('/client/reviews');
  await see('Très bon travail.');
});

await step('Profil : enregistrement et nom mis à jour dans l’en-tête', async () => {
  await page.goto('/client/profile');
  await page.fill('[name=first_name]', 'Evelyne');
  await button(/Enregistrer/).click();
  await see('ont été enregistrées');
  await page.locator('header').getByText('Evelyne Espace').waitFor();
});

await step('Paramètres : préférences gardées sur l’appareil', async () => {
  await page.goto('/client/settings');
  await page.locator('[name=notifications_reviews]').uncheck();
  await button(/Enregistrer/).click();
  await see('ont été enregistrées');
  await page.reload();
  await page.locator('[name=notifications_reviews]').waitFor();
  assert.equal(await page.locator('[name=notifications_reviews]').isChecked(), false);
});

await step('Sécurité : mauvais mot de passe refusé, puis changement', async () => {
  await page.goto('/client/security');
  const fields = page.locator('[data-view] input[type=password]');
  await fields.first().waitFor();
  const [current, next, confirm] = [0, 1, 2].map((i) => page.locator('[data-view] input').nth(i));
  const submit = button('Modifier le mot de passe');
  assert.ok(await submit.isDisabled());
  await current.fill('faux-mot-de-passe');
  await next.fill('Nouveau12345!');
  await confirm.fill('Nouveau12345!');
  await see('Fort');
  await submit.click();
  await page.locator('[data-view] .text-error, [data-view] [class*=error]').first().waitFor();
  await current.fill(password);
  await submit.click();
  await see('Votre mot de passe a été modifié.');
  password = 'Nouveau12345!';
});

await step('Mobile : menu et aucun débordement', async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/client/dashboard', '/client/search', '/client/requests/new', '/client/requests', '/client/reviews', '/client/notifications', '/client/profile', '/client/settings', '/client/security']) {
    await page.goto(path);
    await page.locator('[data-view] main, [data-view] section, [data-view] h1').first().waitFor();
    await page.waitForLoadState('networkidle');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `débordement : ${path}`);
  }
  await page.click('[data-menu-toggle]');
  await page.locator('aside a[href="/client/reviews"]').click();
  await at('/client/reviews');
  await page.setViewportSize({ width: 1280, height: 800 });
});

await step('Déconnexion', async () => {
  await page.locator('[data-logout]').click();
  await page.waitForURL(/\/login/);
  await page.goto('/client/dashboard');
  await page.waitForURL(/\/login/);
});

await step('Aucune erreur JavaScript ni erreur serveur', async () => {
  assert.deepEqual(crashes, []);
  assert.deepEqual(unexpected, []);
});
await finish();
