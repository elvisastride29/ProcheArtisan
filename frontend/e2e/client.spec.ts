import { expect, test } from '@playwright/test';
import path from 'node:path';
import { attachErrorCollectors, assertNoCriticalErrors } from './helpers/console';

const clientState = path.join(__dirname, '.auth', 'client.json');

test.describe('Espace Client', () => {
  test.use({ storageState: clientState });

  test('Dashboard client', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    await page.goto('/client/dashboard');
    await expect(page).toHaveURL(/\/client\/dashboard/);
    await expect(page.getByRole('link', { name: /demandes|Demandes/i }).first()).toBeVisible();
    assertNoCriticalErrors(errors, 'client-dashboard');
  });

  test('Publier une demande ouverte', async ({ page }) => {
    test.setTimeout(90_000);
    const errors = attachErrorCollectors(page);
    await page.goto('/client/requests/new');
    await expect(page.getByRole('heading', { name: /Publier une demande|Envoyer une demande/i })).toBeVisible();
    await expect(page.getByText(/Chargement du formulaire/i)).toHaveCount(0, { timeout: 20_000 });

    const categoriesRes = page.waitForResponse(
      (r) => r.url().includes('/api/categories') && r.ok(),
      { timeout: 20_000 },
    ).catch(() => null);
    await page.reload();
    await categoriesRes;
    await expect(page.getByText(/Chargement du formulaire/i)).toHaveCount(0, { timeout: 20_000 });

    const category = page.locator('select[formControlName="category_id"]');
    await expect(category).toBeVisible();
    await expect.poll(async () => category.locator('option').count(), { timeout: 20_000 }).toBeGreaterThan(1);

    const servicesRes = page.waitForResponse(
      (r) => /\/catalog\/categories\/\d+\/services/.test(r.url()) && r.ok(),
      { timeout: 20_000 },
    );
    await category.selectOption({ label: 'Plomberie' });
    await servicesRes;

    const service = page.locator('select[formControlName="service_id"]');
    await expect.poll(async () => service.locator('option').count(), { timeout: 20_000 }).toBeGreaterThan(1);
    await service.selectOption({ index: 1 });

    const title = `E2E fuite cuisine ${Date.now()}`;
    await page.locator('input[formControlName="title"]').fill(title);
    await page.locator('textarea[formControlName="description"]').fill(
      'Description de test Playwright pour une demande ouverte de plomberie.',
    );
    await page.locator('input[formControlName="city"]').fill('Cotonou');
    const district = page.locator('input[formControlName="district"]');
    if (await district.count()) {
      await district.fill('Akpakpa');
    }

    // Keep uploads optional here — assert creation via API response + success screen.
    const create = page.waitForResponse(
      (r) => r.url().includes('/api/client/requests') && r.request().method() === 'POST',
      { timeout: 30_000 },
    );
    await page.getByRole('button', { name: /Publier la demande|Envoyer la demande/i }).click();
    const res = await create;
    const body = await res.json().catch(() => ({}));
    expect(res.ok(), `Create failed ${res.status()}: ${JSON.stringify(body)}`).toBeTruthy();
    await expect(page.getByRole('heading', { name: /Demande envoyée/i })).toBeVisible({ timeout: 20_000 });

    const view = page.getByRole('link', { name: /Voir la demande/i });
    await view.click();
    await expect(page).toHaveURL(/\/client\/requests\/\d+/);
    await expect(page.getByText(title).first()).toBeVisible();
    assertNoCriticalErrors(errors, 'client-new-request');
  });

  test('Mes demandes: liste et détail', async ({ page }) => {
    await page.goto('/client/requests');
    await expect(page).toHaveURL(/\/client\/requests/);
    const links = page.locator('a[href*="/client/requests/"]');
    const count = await links.count();
    let opened = false;
    for (let i = 0; i < count; i++) {
      const href = await links.nth(i).getAttribute('href');
      if (href && /\/client\/requests\/\d+/.test(href)) {
        await links.nth(i).click();
        opened = true;
        break;
      }
    }
    if (opened) {
      await expect(page).toHaveURL(/\/client\/requests\/\d+/);
      await expect(page.getByRole('heading').first()).toBeVisible();
    }
  });

  test('Recherche artisan authentifiée', async ({ page }) => {
    await page.goto('/client/search');
    await expect(page).toHaveURL(/\/client\/search/);
    await page.waitForTimeout(1000);
  });

  test('Profil / paramètres', async ({ page }) => {
    await page.goto('/client/settings');
    await expect(page).toHaveURL(/\/client\/settings|\/client\/profile/);
    await expect(page.getByRole('heading').first()).toBeVisible();
  });

  test('Notifications', async ({ page }) => {
    await page.goto('/client/notifications');
    await expect(page).toHaveURL(/\/client\/notifications/);
  });
});
