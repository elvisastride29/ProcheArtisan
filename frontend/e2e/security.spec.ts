import { expect, test } from '@playwright/test';
import path from 'node:path';
import { clearSession } from './helpers/auth';
import { USERS } from './helpers/users';

const clientState = path.join(__dirname, '.auth', 'client.json');
const artisanState = path.join(__dirname, '.auth', 'artisan.json');

test.describe('Sécurité des accès', () => {
  test('Invité redirigé hors espaces privés', async ({ page }) => {
    await clearSession(page);
    for (const route of ['/client/dashboard', '/artisan/dashboard', '/admin/dashboard']) {
      await page.goto(route);
      await page.waitForURL(/\/login/, { timeout: 15_000 });
      expect(page.url()).toMatch(/\/login/);
    }
  });

  test('Client ne peut pas accéder Admin ni Artisan', async ({ browser }) => {
    const context = await browser.newContext({ storageState: clientState });
    const page = await context.newPage();

    await page.goto('/admin/dashboard');
    await page.waitForTimeout(1000);
    expect(page.url()).not.toMatch(/\/admin\/dashboard/);

    await page.goto('/artisan/dashboard');
    await page.waitForTimeout(1000);
    expect(page.url()).not.toMatch(/\/artisan\/dashboard/);
    await context.close();
  });

  test('Artisan ne peut pas accéder Admin ni Client', async ({ browser }) => {
    const context = await browser.newContext({ storageState: artisanState });
    const page = await context.newPage();

    await page.goto('/admin/dashboard');
    await page.waitForTimeout(1000);
    expect(page.url()).not.toMatch(/\/admin\/dashboard/);

    await page.goto('/client/dashboard');
    await page.waitForTimeout(1000);
    expect(page.url()).not.toMatch(/\/client\/dashboard/);
    await context.close();
  });

  test('CIP privée non accessible sans URL signée', async ({ page }) => {
    const res = await page.request.get('/api/media/artisans/1/cip');
    expect([401, 403, 404, 302, 419]).toContain(res.status());
  });

  test('API admin refuse un token client', async ({ browser }) => {
    const context = await browser.newContext({ storageState: clientState });
    const page = await context.newPage();
    await page.goto('/');
    const status = await page.evaluate(async () => {
      const token = localStorage.getItem('pa_token');
      const res = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      });
      return res.status;
    });
    expect([401, 403]).toContain(status);
    await context.close();
  });
});
