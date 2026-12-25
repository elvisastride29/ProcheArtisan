// Espace artisan. ÉCRIT DES DONNÉES (comptes, demandes, messages, fichiers, abonnement) :
// à lancer uniquement contre une base jetable avec les données de démo. Variable : BASE_URL.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { harness } from './harness.mjs';

const { page, step, crashes, finish } = await harness();
const stamp = Date.now();
const email = `e2e.metier.${stamp}@example.test`;
let password = 'Motdepasse123';
const backend = fileURLToPath(new URL('../../../backend', import.meta.url));
const picture = { name: 'photo.jpg', mimeType: 'image/jpeg', buffer: readFileSync(new URL('../../assets/electricienne.jpg', import.meta.url)) };

const unexpected = [];
page.on('response', (response) => response.status() >= 500 && unexpected.push(`${response.status()} ${response.url()}`));

const see = (text) => page.getByText(text).filter({ visible: true }).first().waitFor();
const view = () => page.locator('[data-view]').first();
const button = (name) => view().getByRole('button', { name }).filter({ visible: true }).first();
const field = (name) => page.locator(`[data-view] [name="${name}"]`);

async function api(method, path, { token, data } = {}) {
  const headers = { Accept: 'application/json', ...(token && { Authorization: `Bearer ${token}` }) };
  const response = await page.request.fetch(`/api${path}`, { method, headers, data });
  assert.ok(response.ok(), `${method} ${path} : ${response.status()} ${await response.text()}`);
  return response.json();
}
const login = (address, secret = 'password') => api('POST', '/auth/login', { data: { email: address, password: secret } });

async function open(account, path) {
  await page.goto('/');
  await page.evaluate(([token, user]) => {
    localStorage.clear();
    localStorage.setItem('pa_token', token);
    localStorage.setItem('pa_user', user);
  }, [account.token, JSON.stringify(account.user)]);
  await page.goto(path);
  await view().waitFor();
}

const tinker = (code) => execFileSync('php', ['artisan', 'tinker', `--execute=${code}`], { cwd: backend }).toString().trim().split('\n').pop();

let artisan;
await step('Nouvel artisan sans profil : tableau de bord et menu', async () => {
  artisan = await api('POST', '/auth/register/artisan', { data: { first_name: 'Ibou', last_name: 'Métier', email, phone: '97000000', password, password_confirmation: password } });
  await open(artisan, '/artisan/dashboard');
  await see('Bonjour, Ibou');
  assert.equal(await page.locator('aside a[href="/artisan/subscription"]').count(), 1);
});

await step('Profil : création puis mise à jour avec photo et CIP', async () => {
  await page.goto('/artisan/profile');
  await button(/Enregistrer les modifications/).click();
  await see('Le nom d’affichage est obligatoire.');
  await field('display_name').fill(`Atelier ${stamp}`);
  await field('category_id').selectOption({ label: 'Plomberie' });
  await field('description').fill('Plombier de test avec une description suffisamment longue.');
  await field('years').fill('4');
  await button(/Enregistrer les modifications/).click();
  await see('Profil mis à jour avec succès.');
  const files = page.locator('[data-view] input[type=file]');
  await files.nth(0).setInputFiles(picture);
  await files.nth(1).setInputFiles(picture);
  await field('specialties').fill('fuite, chauffe-eau');
  const sent = page.waitForResponse((r) => r.url().endsWith('/api/artisan/profile/update'));
  await button(/Enregistrer les modifications/).click();
  assert.equal((await sent).status(), 200);
  const { profile } = await api('GET', '/artisan/profile', { token: artisan.token });
  assert.ok(profile.photo_url && profile.cip_photo_url, 'fichiers absents');
  assert.deepEqual(profile.specialties, ['fuite', 'chauffe-eau']);
  assert.equal(profile.years_of_experience, 4);
});

await step('Services : ajout, désactivation et quota de la formule gratuite', async () => {
  await page.goto('/artisan/services');
  for (let index = 1; index <= 3; index += 1) {
    await button(/Ajouter (un service|mon premier service)/).click();
    await field('new_service').locator('option').nth(1).waitFor({ state: 'attached' });
    await field('new_service').selectOption({ index: 1 });
    await button(/^Ajouter$/).click();
    await see(`Actifs (${index})`);
  }
  await view().locator('input[type=checkbox]').first().evaluate((node) => node.click());
  await see('Inactifs (1)');
  assert.equal(await button(/Ajouter un service/).isDisabled(), true);
  await see('Quota atteint.');
});

await step('Zones : ajout, modification, quota et suppression', async () => {
  await page.goto('/artisan/locations');
  await button(/Ajouter une zone/).click();
  await page.locator('#city-select').selectOption('Cotonou');
  await page.locator('#district-select').fill('Akpakpa');
  await button(/Enregistrer la zone/).click();
  await see('Zone ajoutée avec succès');
  // La liste est rechargée après le message : attendre la zone avant de la modifier.
  await see(/Akpakpa/);
  await button(/Modifier la zone principale/).click();
  await page.locator('#district-select').fill('Fidjrossè');
  await button(/Enregistrer les modifications/).click();
  await see('Zone mise à jour avec succès');
  assert.equal(await button(/Ajouter une zone/).isDisabled(), true);
  const { locations } = await api('GET', '/artisan/locations', { token: artisan.token });
  assert.equal(locations[0].district, 'Fidjrossè');
});

await step('Réalisations : ajout avec image, recherche, suppression confirmée', async () => {
  await page.goto('/artisan/achievements');
  await button(/Ajouter une réalisation|1ère réalisation/).click();
  await button(/Enregistrer la réalisation/).click();
  // Comme dans Angular, ce gabarit n'affiche pas l'erreur : on vérifie que rien n'est créé.
  assert.equal((await api('GET', '/artisan/achievements', { token: artisan.token })).achievements.length, 0);
  await page.locator('#achievement-title').fill(`Chantier ${stamp}`);
  await view().locator('input[type=file]').setInputFiles(picture);
  await button(/Enregistrer la réalisation/).click();
  await see('Réalisation ajoutée avec succès');
  await page.locator('#search-input').pressSequentially('zzz');
  await page.getByRole('heading', { name: `Chantier ${stamp}` }).waitFor({ state: 'detached' });
  await page.locator('#search-input').fill('');
  await view().locator('article button', { hasText: 'delete' }).first().click();
  await button(/^Supprimer$/).click();
  await page.waitForFunction(() => !document.querySelector('[data-view]').textContent.includes('Toutes (1)'));
  assert.equal((await api('GET', '/artisan/achievements', { token: artisan.token })).achievements.length, 0);
});

await step('Mon compte : nom mis à jour dans l’en-tête', async () => {
  await page.goto('/artisan/account');
  await page.locator('#firstname').fill('Ibrahim');
  await button(/Enregistrer les modifications/).click();
  await see('Vos informations ont été mises à jour.');
  await page.locator('header').getByText('Ibrahim Métier').waitFor();
});

await step('Paramètres : préférences gardées sur l’appareil', async () => {
  await page.goto('/artisan/settings');
  await page.locator('#toggle_avis').evaluate((node) => node.click());
  await button(/Enregistrer les préférences/).click();
  await page.reload();
  await page.locator('#toggle_avis').waitFor({ state: 'attached' });
  assert.equal(await page.locator('#toggle_avis').isChecked(), false);
});

await step('Sécurité : changement de mot de passe', async () => {
  await page.goto('/artisan/security');
  await page.locator('#current_password').fill(password);
  await page.locator('#new_password').fill('Nouveau12345!');
  await page.locator('#new_password_confirmation').fill('Nouveau12345!');
  await button(/Modifier le mot de passe/).click();
  await see('Votre mot de passe a été modifié avec succès.');
  password = 'Nouveau12345!';
});

await step('Abonnement : passage en Premium puis arrêt', async () => {
  await page.goto('/artisan/subscription');
  await button(/Choisir|Passer|Souscrire/).click();
  await page.waitForLoadState('networkidle');
  const current = await api('GET', '/artisan/subscription', { token: artisan.token });
  const history = await api('GET', '/artisan/subscriptions', { token: artisan.token });
  assert.ok(history.subscriptions.length >= 1, `aucun abonnement créé (${JSON.stringify(current.subscription)})`);
  if (current.subscription?.status === 'active' && !current.subscription.plan?.is_free) {
    await button(/Annuler le renouvellement/).click();
    await button(/Confirmer l'arrêt/).click();
    await page.waitForLoadState('networkidle');
  }
});

// Parcours croisé avec un client, sur un artisan de démonstration vérifié.
let client;
let pro;
let serviceId;
const create = async (title, extra = {}) => (await api('POST', '/client/requests', {
  token: client.token,
  data: { service_id: serviceId, title, description: 'Demande de test', city: 'Cotonou', ...extra },
})).request;

await step('Demandes : compteur du menu, acceptation depuis la liste', async () => {
  client = await login('client1@procheartisan.test');
  pro = await login('artisan1@procheartisan.test');
  const { profile } = await api('GET', '/artisan/profile', { token: pro.token });
  serviceId = (await api('GET', '/artisan/services', { token: pro.token })).services.find((offer) => offer.is_active).service.id;
  await create(`Accepter ${stamp}`, { artisan_profile_id: profile.id });
  await create(`Refuser ${stamp}`, { artisan_profile_id: profile.id });
  await open(pro, '/artisan/requests');
  await page.locator('[data-badge="pending"]').filter({ hasText: /\d/ }).waitFor();
  await page.locator('#search-requests').pressSequentially(`Accepter ${stamp}`);
  await view().locator('tr', { hasText: `Accepter ${stamp}` }).getByRole('button', { name: /Accepter/ }).click();
  await view().locator('tr', { hasText: `Accepter ${stamp}` }).getByText('Acceptée').waitFor();
  assert.ok(page.url().endsWith('/artisan/requests'), 'le détail ne doit pas s’ouvrir');
});

await step('Détail : message envoyé, réponse du client reçue, clôture', async () => {
  await view().locator('tr', { hasText: `Accepter ${stamp}` }).getByRole('button', { name: /Voir/ }).click();
  await page.waitForURL(/\/artisan\/requests\/\d+$/);
  const id = page.url().match(/(\d+)$/)[1];
  await page.getByPlaceholder('Message').fill('Je passe demain.');
  await page.locator('[data-keep=chat] button[aria-label=Envoyer]').click();
  await page.locator('[data-keep=chat] article', { hasText: 'Je passe demain.' }).waitFor();
  await api('POST', `/client/requests/${id}/messages`, { token: client.token, data: { body: 'Parfait, à demain.' } });
  await page.locator('[data-keep=chat] article', { hasText: 'Parfait, à demain.' }).waitFor();
  await button(/Marquer comme terminée/).click();
  await button(/Valider la clôture/).click();
  await see('Prestation terminée');
  assert.equal((await api('GET', `/client/requests/${id}`, { token: client.token })).request.status, 'completed');
  await api('POST', `/client/requests/${id}/review`, { token: client.token, data: { rating: 4, comment: `Avis ${stamp}` } });
});

await step('Détail : refus avec motif', async () => {
  await page.goto('/artisan/requests');
  await view().locator('tr', { hasText: `Refuser ${stamp}` }).getByRole('button', { name: /Voir/ }).click();
  await button(/Refuser la demande/).click();
  await view().getByPlaceholder('Planning complet').fill('Planning complet');
  await button(/Confirmer le refus/).click();
  await see('Motif : Planning complet');
});

await step('Demande disponible : marquer son intérêt', async () => {
  const request = await create(`Ouverte ${stamp}`);
  tinker(`App\\Models\\ServiceRequest::whereKey(${request.id})->update(['moderation_status' => 'approved', 'moderated_at' => now()]); echo 'ok';`);
  await page.goto('/artisan/requests/available');
  await see(`Ouverte ${stamp}`);
  await page.goto(`/artisan/requests/${request.id}`);
  await view().getByPlaceholder('Présentez-vous').fill('Disponible cette semaine.');
  const sent = page.waitForResponse((r) => r.url().endsWith(`/requests/${request.id}/interest`));
  await button(/Je suis intéressé/).click();
  assert.ok((await sent).ok());
});

await step('Avis reçus et filtre par note', async () => {
  await page.goto('/artisan/reviews');
  await see(`Avis ${stamp}`);
  await button(/5 ★/).click();
  await page.getByText(`Avis ${stamp}`).waitFor({ state: 'detached' });
  await button(/4 ★/).click();
  await see(`Avis ${stamp}`);
});

await step('Notifications : marquer une puis toutes comme lues', async () => {
  const unread = async () => (await api('GET', '/notifications/unread-count', { token: pro.token })).unread_count;
  await create(`Notification ${stamp}`, { artisan_profile_id: (await api('GET', '/artisan/profile', { token: pro.token })).profile.id });
  const before = await unread();
  assert.ok(before > 0, 'aucune notification à lire');
  await page.goto('/artisan/notifications');
  await button(/Marquer lu/).click();
  await page.waitForLoadState('networkidle');
  assert.equal(await unread(), before - 1);
  await button(/Tout marquer comme lu/).click();
  await page.locator('[data-dot]').waitFor({ state: 'hidden' });
  assert.equal(await unread(), 0);
});

await step('Mobile : aucun débordement, menu', async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['dashboard', 'profile', 'services', 'locations', 'achievements', 'requests', 'requests/available', 'reviews', 'notifications', 'subscription', 'account', 'settings', 'security']) {
    await page.goto(`/artisan/${path}`);
    await view().locator('h1, h2').first().waitFor({ state: 'attached' });
    await page.waitForLoadState('networkidle');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `débordement : ${path}`);
  }
  await page.click('[data-menu-toggle]');
  await page.locator('aside a[href="/artisan/reviews"]').click();
  await page.waitForURL(/\/artisan\/reviews/);
  await page.setViewportSize({ width: 1280, height: 800 });
});

await step('Déconnexion', async () => {
  await page.locator('[data-logout]').click();
  await page.waitForURL(/\/login/);
});

await step('Aucune erreur JavaScript ni erreur serveur', async () => {
  assert.deepEqual(crashes, []);
  assert.deepEqual(unexpected, []);
});
await finish();
