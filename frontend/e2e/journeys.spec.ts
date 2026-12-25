import { expect, test } from '@playwright/test';
import path from 'node:path';
import { clearSession, loginViaApi, loginViaUi } from './helpers/auth';
import { attachErrorCollectors, assertNoCriticalErrors } from './helpers/console';
import { USERS } from './helpers/users';

const fixturePng = path.join(__dirname, 'fixtures', 'sample.png');
const clientState = path.join(__dirname, '.auth', 'client.json');
const adminState = path.join(__dirname, '.auth', 'admin.json');

test.describe('Scénarios bout-en-bout', () => {
  test('Client publie une demande ouverte → admin voit la demande', async ({ browser }) => {
    test.setTimeout(120_000);
    const title = `E2E parcours ouvert ${Date.now()}`;

    const clientContext = await browser.newContext({ storageState: clientState });
    const clientPage = await clientContext.newPage();
    const errors = attachErrorCollectors(clientPage);

    await clientPage.goto('/client/requests/new');
    await expect(clientPage.getByText(/Chargement du formulaire/i)).toHaveCount(0, { timeout: 20_000 });
    const category = clientPage.locator('select[formControlName="category_id"]');
    await expect.poll(async () => category.locator('option').count(), { timeout: 20_000 }).toBeGreaterThan(1);
    const servicesRes = clientPage.waitForResponse(
      (r) => /\/catalog\/categories\/\d+\/services/.test(r.url()) && r.ok(),
      { timeout: 20_000 },
    );
    await category.selectOption({ label: 'Plomberie' });
    await servicesRes;
    const service = clientPage.locator('select[formControlName="service_id"]');
    await expect.poll(async () => service.locator('option').count(), { timeout: 20_000 }).toBeGreaterThan(1);
    await service.selectOption({ index: 1 });
    await clientPage.locator('input[formControlName="title"]').fill(title);
    await clientPage.locator('textarea[formControlName="description"]').fill(
      'Parcours E2E: demande ouverte à modérer puis diffuser.',
    );
    await clientPage.locator('input[formControlName="city"]').fill('Cotonou');

    const create = clientPage.waitForResponse(
      (r) => r.url().includes('/api/client/requests') && r.request().method() === 'POST',
    );
    await clientPage.getByRole('button', { name: /Publier la demande|Envoyer la demande/i }).click();
    const created = await create;
    const body = await created.json().catch(() => ({}));
    expect(created.ok(), `Create failed ${created.status()}: ${JSON.stringify(body)}`).toBeTruthy();
    await expect(clientPage.getByRole('heading', { name: /Demande envoyée/i })).toBeVisible({ timeout: 20_000 });
    await clientContext.close();

    const adminContext = await browser.newContext({ storageState: adminState });
    const adminPage = await adminContext.newPage();
    await adminPage.goto('/admin/requests');
    await adminPage.waitForTimeout(1500);

    const moderation = adminPage.locator('select').filter({ hasText: /valider|Validées|Rejetées/i }).first();
    if (await moderation.isVisible().catch(() => false)) {
      await moderation.selectOption('pending');
      await adminPage.waitForTimeout(500);
    } else {
      const pendingChip = adminPage.getByRole('button', { name: /À valider/i });
      if (await pendingChip.isVisible().catch(() => false)) {
        await pendingChip.click();
      }
    }

    const search = adminPage.locator('#filter-search');
    if (await search.isVisible().catch(() => false)) {
      await search.fill(title);
      await adminPage.waitForTimeout(800);
    }
    await expect(adminPage.getByText(title).first()).toBeVisible({ timeout: 25_000 });
    assertNoCriticalErrors(errors, 'e2e-open-request');
    await adminContext.close();
  });

  test('Client → Artisan: demande directe si artisan public accessible', async ({ page }) => {
    test.setTimeout(120_000);
    const errors = attachErrorCollectors(page);

    await clearSession(page);
    await page.goto('/search');
    await page.waitForTimeout(1200);
    const artisanLink = page.locator('a[href*="/artisans/"]').first();
    test.skip(!(await artisanLink.isVisible().catch(() => false)), 'Aucun artisan public listé');

    await artisanLink.click();
    await expect(page).toHaveURL(/\/artisans\/\d+/);
    const cta = page.getByRole('link', { name: /demander|contacter|Demande/i }).first();
    if (await cta.isVisible().catch(() => false)) {
      await cta.click();
    }

    if (page.url().includes('/login')) {
      await loginViaUi(page, USERS.client, 'client');
    }

    if (page.url().includes('/client/requests/new') || page.url().includes('artisan=')) {
      const service = page.locator('select[formControlName="service_id"]');
      if (await service.count()) {
        await expect.poll(async () => service.locator('option').count()).toBeGreaterThan(1);
        await service.selectOption({ index: 1 });
      }
      await page.locator('input[formControlName="title"]').fill(`E2E directe ${Date.now()}`);
      await page.locator('textarea[formControlName="description"]').fill('Demande directe E2E Playwright.');
      await page.locator('input[formControlName="city"]').fill('Cotonou');
      await page.getByRole('button', { name: /Envoyer la demande|Publier/i }).click();
      await expect(page.getByRole('heading', { name: /Demande envoyée/i })).toBeVisible({ timeout: 25_000 });
    }

    assertNoCriticalErrors(errors, 'e2e-direct-request');
  });

  test('Messagerie: échange texte sur une demande acceptée si disponible', async ({ browser }) => {
    test.setTimeout(90_000);
    const context = await browser.newContext({ storageState: clientState });
    const page = await context.newPage();
    await page.goto('/client/requests');
    await page.waitForTimeout(1000);

    const detail = page.locator('a[href*="/client/requests/"]').first();
    if (!(await detail.isVisible().catch(() => false))) {
      await context.close();
      test.skip(true, 'Aucune demande client');
    }

    await detail.click();
    const chatInput = page.locator('textarea, input[placeholder*="message" i]').first();
    if (!(await chatInput.isVisible().catch(() => false))) {
      await context.close();
      test.skip(true, 'Pas de messagerie sur cette demande (statut non accepté)');
    }

    const message = `E2E message ${Date.now()}`;
    await chatInput.fill(message);
    const send = page.getByRole('button', { name: /Envoyer|Send/i }).first();
    await send.click();
    await expect(page.getByText(message).first()).toBeVisible({ timeout: 20_000 });

    const file = page.locator('input[type="file"]').first();
    if (await file.count()) {
      await file.setInputFiles(fixturePng);
      await page.waitForTimeout(800);
    }
    await context.close();
  });
});
