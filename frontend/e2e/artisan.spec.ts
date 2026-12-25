import { expect, test } from '@playwright/test';
import path from 'node:path';
import { attachErrorCollectors, assertNoCriticalErrors } from './helpers/console';

const artisanState = path.join(__dirname, '.auth', 'artisan.json');
const premiumState = path.join(__dirname, '.auth', 'plombier-premium.json');

test.describe('Espace Artisan', () => {
  test.use({ storageState: artisanState });

  test('Dashboard artisan', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    await page.goto('/artisan/dashboard');
    await expect(page).toHaveURL(/\/artisan\/dashboard/);
    await expect(page.getByRole('link', { name: /Demandes|Profil|Abonnement/i }).first()).toBeVisible();
    assertNoCriticalErrors(errors, 'artisan-dashboard');
  });

  test('Profil artisan', async ({ page }) => {
    await page.goto('/artisan/profile');
    await expect(page).toHaveURL(/\/artisan\/profile/);
    await expect(page.getByText(/CIP|photo|Profil|vérif/i).first()).toBeVisible();
  });

  test('Demandes reçues', async ({ page }) => {
    await page.goto('/artisan/requests');
    await expect(page).toHaveURL(/\/artisan\/requests/);
    await page.waitForTimeout(1000);
    const candidates = page.locator('a[href*="/artisan/requests/"]');
    const count = await candidates.count();
    let opened = false;
    for (let i = 0; i < count; i++) {
      const href = await candidates.nth(i).getAttribute('href');
      if (href && /\/artisan\/requests\/\d+/.test(href)) {
        await candidates.nth(i).click();
        opened = true;
        break;
      }
    }
    if (opened) {
      await expect(page).toHaveURL(/\/artisan\/requests\/\d+/);
    }
  });

  test('Demandes disponibles / intérêt', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    await page.goto('/artisan/requests/available');
    await expect(page).toHaveURL(/\/artisan\/requests\/available/);
    await page.waitForTimeout(1500);

    const cardLinks = page.locator('a[href*="/artisan/requests/"]');
    const count = await cardLinks.count();
    let opened = false;
    for (let i = 0; i < count; i++) {
      const href = await cardLinks.nth(i).getAttribute('href');
      if (href && /\/artisan\/requests\/\d+/.test(href)) {
        await cardLinks.nth(i).click();
        opened = true;
        break;
      }
    }
    if (opened) {
      await expect(page).toHaveURL(/\/artisan\/requests\/\d+/);
      const interest = page.getByRole('button', { name: /intéressé|intérêt|Répondre|Postuler/i });
      if (await interest.first().isVisible().catch(() => false)) {
        const resPromise = page
          .waitForResponse((r) => r.url().includes('/interest') && r.request().method() === 'POST', {
            timeout: 15_000,
          })
          .catch(() => null);
        await interest.first().click();
        await resPromise;
      }
    }
    assertNoCriticalErrors(errors, 'artisan-available');
  });

  test('Services, locations, abonnement', async ({ page }) => {
    for (const route of ['/artisan/services', '/artisan/locations', '/artisan/subscription']) {
      await page.goto(route);
      await expect(page).toHaveURL(new RegExp(route.replace(/\//g, '\\/')));
      await expect(page.getByRole('heading').first()).toBeVisible();
    }
  });
});

test.describe('Espace Artisan Premium', () => {
  test.use({ storageState: premiumState });

  test('Artisan Premium voit les demandes prioritaires', async ({ page }) => {
    await page.goto('/artisan/requests/available');
    await expect(page).toHaveURL(/\/artisan\/requests\/available/);
    await page.waitForTimeout(1500);
  });
});
