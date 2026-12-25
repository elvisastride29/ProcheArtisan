import { expect, test } from '@playwright/test';
import path from 'node:path';
import { attachErrorCollectors, assertNoCriticalErrors } from './helpers/console';

const adminState = path.join(__dirname, '.auth', 'admin.json');

test.describe('Espace Admin', () => {
  test.use({ storageState: adminState });

  test('Dashboard admin', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    const stats = page
      .waitForResponse((r) => r.url().includes('/api/admin/stats') && r.ok(), { timeout: 20_000 })
      .catch(() => null);
    await page.goto('/admin/dashboard');
    await expect(page).toHaveURL(/\/admin\/dashboard/);
    await stats;
    await expect(page.getByRole('heading').first()).toBeVisible();
    assertNoCriticalErrors(errors, 'admin-dashboard');
  });

  test('Gestion artisans: liste, pending, détail', async ({ page }) => {
    await page.goto('/admin/artisans');
    await expect(page).toHaveURL(/\/admin\/artisans/);
    await page.waitForTimeout(1000);

    await page.goto('/admin/artisans/pending');
    await expect(page).toHaveURL(/\/admin\/artisans\/pending/);

    const detail = page.locator('a[href*="/admin/artisans/"]').filter({ hasNotText: /pending|suspended/i }).first();
    if (await detail.isVisible().catch(() => false)) {
      await detail.click();
      await expect(page).toHaveURL(/\/admin\/artisans\/\d+/);
      await expect(page.getByText(/CIP|vérif|suspend|Valider|Rejeter/i).first()).toBeVisible();
    }
  });

  test('Gestion clients', async ({ page }) => {
    await page.goto('/admin/clients');
    await expect(page).toHaveURL(/\/admin\/clients/);
    await page.waitForTimeout(800);
    const detail = page.locator('a[href*="/admin/clients/"]').first();
    if (await detail.isVisible().catch(() => false)) {
      await detail.click();
      await expect(page).toHaveURL(/\/admin\/clients\/\d+/);
    }
  });

  test('Catégories et services', async ({ page }) => {
    await page.goto('/admin/categories');
    await expect(page).toHaveURL(/\/admin\/categories/);
    await expect(page.getByRole('heading').first()).toBeVisible();

    await page.goto('/admin/services');
    await expect(page).toHaveURL(/\/admin\/services/);
    await expect(page.getByRole('heading').first()).toBeVisible();
  });

  test('Demandes: liste, filtre, détail, modération', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    await page.goto('/admin/requests');
    await expect(page).toHaveURL(/\/admin\/requests/);
    await page.waitForTimeout(1200);

    const detail = page.locator('a[href*="/admin/requests/"]').first();
    if (await detail.isVisible().catch(() => false)) {
      await detail.click();
      await expect(page).toHaveURL(/\/admin\/requests\/\d+/);
      const approve = page.getByRole('button', { name: /Approuver|Valider/i });
      const reject = page.getByRole('button', { name: /Rejeter|Refuser/i });
      await expect(approve.or(reject).or(page.getByRole('heading').first())).toBeVisible();
    }
    assertNoCriticalErrors(errors, 'admin-requests');
  });

  test('Abonnements, plans, notifications, paramètres', async ({ page }) => {
    for (const route of [
      '/admin/subscriptions',
      '/admin/plans',
      '/admin/notifications',
      '/admin/settings',
      '/admin/statistics',
    ]) {
      await page.goto(route);
      await expect(page).toHaveURL(new RegExp(route.replace(/\//g, '\\/')));
      await expect(page.locator('body')).toBeVisible();
    }
  });
});
