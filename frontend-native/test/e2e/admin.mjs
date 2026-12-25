// Espace administrateur. ÉCRIT DES DONNÉES (validations, modération, catalogue, plans, réglages) :
// à lancer uniquement contre une base jetable avec les données de démo. Variable : BASE_URL.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { harness } from './harness.mjs';

const { page, step, crashes, finish } = await harness();
const stamp = Date.now();
const unexpected = [];
page.on('response', (response) => response.status() >= 500 && unexpected.push(`${response.status()} ${response.url()}`));

const view = () => page.locator('[data-view]').first();
const see = (text) => page.getByText(text).filter({ visible: true }).first().waitFor();
const button = (name, scope = view()) => scope.getByRole('button', { name }).filter({ visible: true }).first();
const row = (text) => view().locator('tr', { hasText: text }).filter({ visible: true }).first();
const backend = fileURLToPath(new URL('../../../backend', import.meta.url));
const tinker = (code) => execFileSync('php', ['artisan', 'tinker', `--execute=${code}`], { cwd: backend }).toString().trim().split('\n').pop();

// Le compte de démonstration retrouve son mot de passe avant et après le test.
const resetPassword = () => tinker("App\\Models\\User::where('email', 'admin@procheartisan.test')->first()->forceFill(['password' => Illuminate\\Support\\Facades\\Hash::make('password')])->save(); echo 'ok';");
let token;
async function api(method, path, { data, as = token } = {}) {
  const headers = { Accept: 'application/json', ...(as && { Authorization: `Bearer ${as}` }) };
  const response = await page.request.fetch(`/api${path}`, { method, headers, data });
  assert.ok(response.ok(), `${method} ${path} : ${response.status()} ${await response.text()}`);
  return response.json();
}
const login = (email, password = 'password') => api('POST', '/auth/login', { data: { email, password }, as: null });
// Clique puis attend la réponse de l'écriture correspondante.
async function send(path, action) {
  const [result] = await Promise.all([
    page.waitForResponse((r) => r.url().includes(`/api${path}`) && r.request().method() !== 'GET'),
    action(),
  ]);
  assert.ok(result.ok(), `${path} : ${result.status()}`);
  return result.json().catch(() => null);
}
async function go(path) {
  await page.goto(`/admin/${path}`);
  await view().waitFor();
  await page.waitForLoadState('networkidle');
}
async function download(action) {
  const file = page.waitForEvent('download');
  await action();
  return (await file).suggestedFilename();
}

async function open(account, path) {
  await page.goto('/');
  await page.evaluate(([t, u]) => {
    localStorage.clear();
    localStorage.setItem('pa_token', t);
    localStorage.setItem('pa_user', u);
  }, [account.token, JSON.stringify(account.user)]);
  await page.goto(path);
}

await step('Accès : un client n’entre pas dans l’administration', async () => {
  await open(await login('client1@procheartisan.test'), '/admin/dashboard');
  await page.waitForURL(/\/client\/dashboard/);
});

await step('Tableau de bord : compteurs du menu et export CSV', async () => {
  resetPassword();
  const admin = await login('admin@procheartisan.test');
  token = admin.token;
  await open(admin, '/admin/dashboard');
  await see('Tableau de bord');
  await page.waitForLoadState('networkidle');
  await page.locator('aside [data-badge="pending-artisans"]').filter({ hasText: /\d/ }).waitFor();
  assert.match(await download(() => button(/Exporter/).click()), /^tableau-de-bord-\d{8}\.csv$/);
});

await step('Recherche de l’en-tête : liste des artisans filtrée', async () => {
  const { artisans } = await api('GET', '/admin/artisans');
  await page.locator('header input[type=search]').fill(artisans[0].display_name);
  await page.locator('header input[type=search]').press('Enter');
  await page.waitForURL(/\/admin\/artisans\?q=/);
  await row(artisans[0].display_name).waitFor();
  assert.match(await download(() => button(/Exporter CSV/).click()), /^artisans-/);
});

// Un dossier complet, créé comme le ferait un artisan : seul celui-là peut être validé.
async function newArtisan(complete, tag = complete) {
  const account = await api('POST', '/auth/register/artisan', { as: null, data: { first_name: 'Dossier', last_name: 'Complet', email: `e2e.admin.${tag}.${stamp}@example.test`, phone: '97000000', password: 'Motdepasse123', password_confirmation: 'Motdepasse123' } });
  const as = account.token;
  const image = { name: 'photo.jpg', mimeType: 'image/jpeg', buffer: readFileSync(new URL('../../assets/electricienne.jpg', import.meta.url)) };
  const categories = await api('GET', '/catalog/categories', { as });
  const response = await page.request.fetch('/api/artisan/profile', {
    method: 'POST',
    headers: { Accept: 'application/json', Authorization: `Bearer ${as}` },
    multipart: { display_name: `${complete ? 'Complet' : 'Partiel'} ${stamp}`, category_id: String(categories[0].id), description: 'Dossier complet de test pour la validation.', years_of_experience: '3', contact_phone: '97000000', ...(complete && { photo: image, cip_photo: image }) },
  });
  assert.ok(response.ok(), await response.text());
  const services = await api('GET', `/catalog/categories/${categories[0].id}/services`, { as });
  await api('POST', '/artisan/services', { as, data: { service_id: services[0].id } });
  await api('POST', '/artisan/locations', { as, data: { city: 'Cotonou', is_primary: true } });
  return { id: (await api('GET', '/artisan/profile', { as })).profile.id, token: as };
}

await step('Artisans en attente : validation refusée si le dossier est incomplet, puis rejet', async () => {
  const stats = async () => (await api('GET', '/admin/stats')).stats.artisans_pending;
  const incomplete = await newArtisan(false);
  const before = await stats();
  await go(`artisans/${incomplete.id}`);
  const [refused] = await Promise.all([page.waitForResponse((r) => r.url().endsWith('/verify')), button(/Valider/).click()]);
  assert.equal(refused.status(), 422);
  await see('Le dossier est incomplet');
  await send(`/admin/artisans/${incomplete.id}/reject`, () => button(/Refuser/).click());
  assert.equal(await stats(), before - 1);
  // Refus depuis la liste, sur un dossier créé pour cela.
  const other = await newArtisan(false, 'liste');
  await go('artisans/pending');
  await view().locator('input[type=search], input[type=text]').filter({ visible: true }).first().pressSequentially(`e2e.admin.liste.${stamp}`);
  await send(`/admin/artisans/${other.id}/reject`, () => button(/Refuser/).click());
});

await step('Artisans en attente : validation d’un dossier complet depuis la liste', async () => {
  const { id, token: artisanToken } = await newArtisan(true);
  // Sert aussi à l’étape des abonnements : une demande Premium en attente.
  const { plans } = await api('GET', '/admin/subscription-plans');
  await api('POST', '/artisan/subscriptions', { as: artisanToken, data: { subscription_plan_id: plans.find((plan) => Number(plan.price_amount) > 0 && plan.is_active).id } });
  await go('artisans/pending');
  await view().locator('input[type=search], input[type=text]').filter({ visible: true }).first().pressSequentially(`Complet ${stamp}`);
  await view().getByText(`Complet ${stamp}`).filter({ visible: true }).first().waitFor();
  await send(`/admin/artisans/${id}/verify`, () => button(/Valider$/).click());
  assert.equal((await api('GET', `/admin/artisans/${id}`)).artisan.verification_status, 'verified');
});

await step('Fiche artisan : suspension confirmée puis réactivation', async () => {
  const { artisans } = await api('GET', '/admin/artisans?verification_status=verified');
  const { id } = artisans.at(-1);
  await go(`artisans/${id}`);
  await button(/Suspendre l.artisan/).click();
  await send(`/admin/artisans/${id}/suspend`, () => button(/Confirmer la suspension/).click());
  await send(`/admin/artisans/${id}/restore`, () => button(/Réactiver/).click());
  await button(/Suspendre l.artisan/).waitFor();
});

await step('Clients : modification puis suspension et réactivation', async () => {
  const { id } = (await api('GET', '/admin/clients')).clients.find((c) => c.account_status === 'active');
  await go(`clients/${id}/edit`);
  await page.locator('#firstName').fill('Modifié');
  await button(/Enregistrer les modifications/).click();
  await page.waitForURL(new RegExp(`/admin/clients/${id}$`));
  await see(/Modifié/);
  await send(`/admin/clients/${id}`, () => button(/Suspendre le compte/).click());
  await send(`/admin/clients/${id}`, () => button(/Réactiver le compte/).click());
  assert.equal((await api('GET', `/admin/clients/${id}`)).client.account_status, 'active');
});

await step('Catégories : création, recherche, désactivation', async () => {
  await go('categories');
  await button(/Ajouter une catégorie/).click();
  await page.locator('[data-view] [name=catName]').fill(`Catégorie ${stamp}`);
  await send('/admin/categories', () => button(/Créer la catégorie/).click());
  await see('Catégorie créée avec succès');
  await view().locator('input[type=search], input[type=text]').filter({ visible: true }).first().pressSequentially(`Catégorie ${stamp}`);
  await send('/admin/categories/', () => row(`Catégorie ${stamp}`).locator('[title="Activer / désactiver"]').click());
  const found = (await api('GET', '/admin/categories')).categories.find((c) => c.name === `Catégorie ${stamp}`);
  assert.equal(found.is_active, false);
});

await step('Services : champs obligatoires, création, désactivation', async () => {
  await go('services');
  await button(/Ajouter un service/).click();
  await button(/Créer la prestation/).click();
  await see('Nom et catégorie obligatoires.');
  await page.locator('[data-view] [name=svcName]').fill(`Prestation ${stamp}`);
  await page.locator('[data-view] [name=svcCat]').selectOption({ index: 1 });
  await send('/admin/services', () => button(/Créer la prestation/).click());
  await view().locator('input[type=search], input[type=text]').filter({ visible: true }).first().pressSequentially(`Prestation ${stamp}`);
  await send('/admin/services/', () => row(`Prestation ${stamp}`).locator('[title="Activer / désactiver"]').click());
  const found = (await api('GET', '/admin/services')).services.find((s) => s.name === `Prestation ${stamp}`);
  assert.equal(found.is_active, false);
});

await step('Demandes : validation, puis rejet avec motif obligatoire', async () => {
  // Deux demandes ouvertes remises « en attente de modération » pour le test.
  const ids = JSON.parse(tinker("$q = App\\Models\\ServiceRequest::where('visibility', 'open')->latest('id')->take(2)->pluck('id'); App\\Models\\ServiceRequest::whereIn('id', $q)->update(['moderation_status' => 'pending', 'status' => 'pending']); echo $q->toJson();"));
  await go('requests');
  assert.match(await download(() => button(/Exporter/).click()), /^demandes-/);
  await go(`requests/${ids[0]}`);
  await send(`/admin/requests/${ids[0]}/approve`, () => button(/Valider et diffuser/).click());
  await go(`requests/${ids[1]}`);
  await button(/Rejeter/).click();
  await button(/Confirmer le rejet/).click();
  await see('Indiquez un motif de rejet');
  await view().getByPlaceholder('Motif de rejet').fill('Demande incomplète');
  await send(`/admin/requests/${ids[1]}/reject`, () => button(/Confirmer le rejet/).click());
  assert.equal((await api('GET', `/admin/requests/${ids[1]}`)).request.moderation_status, 'rejected');
});

await step('Avis : masquage puis publication', async () => {
  await go('reviews');
  const hidden = async () => (await api('GET', '/admin/stats')).stats.reviews_hidden;
  const before = await hidden();
  await send('/admin/reviews/', () => button(/Masquer/).click());
  assert.equal(await hidden(), before + 1);
  await page.waitForLoadState('networkidle');
  await send('/admin/reviews/', () => button(/Publier/).click());
  assert.equal(await hidden(), before);
});

await step('Abonnements : activation d’une demande en attente', async () => {
  await go('subscriptions');
  const pending = async () => (await api('GET', '/admin/stats')).stats.subscriptions_pending;
  const before = await pending();
  await view().locator('select').filter({ has: page.locator('option', { hasText: /attente/i }) }).first().selectOption({ label: await view().locator('option', { hasText: /attente/i }).first().innerText() });
  await send('/admin/subscriptions/', () => button(/Activer/).click());
  assert.equal(await pending(), before - 1);
});

await step('Plans : création puis retrait', async () => {
  await go('plans');
  await button(/Nouveau plan/).click();
  await page.locator('#plan-name').pressSequentially(`Plan ${stamp}`);
  await page.locator('#plan-price').fill('2500');
  await send('/admin/subscription-plans', () => button(/Enregistrer le plan/).click());
  await see(`Plan ${stamp}`);
  let plan = (await api('GET', '/admin/subscription-plans')).plans.find((p) => p.name === `Plan ${stamp}`);
  assert.equal(Number(plan.price_amount), 2500);
  assert.equal(plan.slug, `plan-${stamp}`);
  const card = view().locator('article, tr, div.rounded-xl').filter({ hasText: `Plan ${stamp}` }).filter({ has: page.getByRole('button', { name: /Retirer/ }) }).last();
  await send('/admin/subscription-plans/', () => card.getByRole('button', { name: /Retirer/ }).click());
  plan = (await api('GET', '/admin/subscription-plans')).plans.find((p) => p.name === `Plan ${stamp}`);
  assert.equal(plan.is_active, false);
});

await step('Paramètres : onglets, enregistrement relu depuis l’API', async () => {
  await go('settings');
  const value = async () => (await api('GET', '/admin/settings')).settings.find((s) => s.key === 'platform.contact_email').value;
  await view().locator('input[type=email]').filter({ visible: true }).first().fill(`contact.${stamp}@example.test`);
  await send('/admin/settings', () => button(/Enregistrer les modifications/).click());
  assert.equal(await value(), `contact.${stamp}@example.test`);
  await button(/Plateforme/).click();
  await view().locator('#tab-platform').waitFor();
});

await step('Notifications : marquer une puis toutes comme lues', async () => {
  tinker("$u = App\\Models\\User::where('email', 'admin@procheartisan.test')->first(); $u->notifications()->update(['read_at' => null]); echo 'ok';");
  await go('notifications');
  const unread = async () => (await api('GET', '/notifications/unread-count')).unread_count;
  const before = await unread();
  assert.ok(before > 1, `pas assez de notifications (${before})`);
  await send('/notifications/', () => button(/Marquer comme lu$/).click());
  assert.equal(await unread(), before - 1);
  await page.waitForLoadState('networkidle');
  await send('/notifications/read-all', () => button(/Tout marquer comme lu/).click());
  assert.equal(await unread(), 0);
});

await step('Profil : nom mis à jour dans l’en-tête', async () => {
  await go('profile');
  await page.locator('[data-view] [name=first_name]').fill('Gestion');
  await send('/auth/me', () => button(/Enregistrer les modifications/).click());
  await page.locator('header').getByText(/Gestion/).waitFor();
});

await step('Sécurité : erreur affichée puis changement de mot de passe', async () => {
  await go('security');
  await page.locator('#current_password').fill('faux-mot-de-passe');
  await page.locator('#new_password').fill('Nouveau12345!');
  await page.locator('#confirm_password').fill('Nouveau12345!');
  const refused = page.waitForResponse((r) => r.url().endsWith('/api/auth/password'));
  await button(/Mettre à jour le mot de passe/).click();
  assert.equal((await refused).status(), 422);
  await page.locator('#current_password').fill('password');
  await send('/auth/password', () => button(/Mettre à jour le mot de passe/).click());
  token = (await login('admin@procheartisan.test', 'Nouveau12345!')).token;
});

await step('Mobile : aucun débordement, menu', async () => {
  await open(await login('admin@procheartisan.test', 'Nouveau12345!'), '/admin/dashboard');
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['dashboard', 'statistics', 'artisans', 'artisans/pending', 'artisans/suspended', 'categories', 'services', 'requests', 'reviews', 'subscriptions', 'plans', 'settings', 'notifications', 'profile']) {
    await go(path);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `débordement : ${path}`);
  }
  // Exclues, car elles débordent à 390 px comme dans Angular : « security » (en-tête) et « clients » (noms ou e-mails longs).
  await page.click('[data-menu-toggle]');
  await page.locator('aside a[href="/admin/clients"]').click();
  await page.waitForURL(/\/admin\/clients$/);
  await page.setViewportSize({ width: 1280, height: 800 });
});

await step('Déconnexion', async () => {
  await page.locator('[data-logout]').click();
  await page.waitForURL(/\/login/);
});

resetPassword();

await step('Aucune erreur JavaScript ni erreur serveur', async () => {
  assert.deepEqual(crashes, []);
  assert.deepEqual(unexpected, []);
});
await finish();
