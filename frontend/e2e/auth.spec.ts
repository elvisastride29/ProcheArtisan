import { expect, test } from '@playwright/test';
import { clearSession, loginViaUi, logoutViaUi } from './helpers/auth';
import { attachErrorCollectors, assertNoCriticalErrors } from './helpers/console';
import { USERS } from './helpers/users';

test.describe('Authentification', () => {
  test.beforeEach(async ({ page }) => {
    await clearSession(page);
  });

  test('Login: formulaire et mauvais identifiants', async ({ page }) => {
    await page.goto('/login?tab=client');
    await expect(page.locator('#auth-form')).toBeVisible();
    await expect(page.locator('#identifier')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();

    await page.locator('#identifier').fill('wrong@procheartisan.test');
    await page.locator('#password').fill('bad-password-1');
    await page.locator('#submit-btn').click();
    await expect(page.locator('p.font-body-sm.text-error')).toBeVisible({ timeout: 15_000 });
    await expect(page).toHaveURL(/\/login/);
  });

  test('Login client réussi + session + déconnexion', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    await loginViaUi(page, USERS.client, 'client');
    await expect(page).toHaveURL(/\/client\//);
    await page.goto('/client/dashboard');
    await expect(page).toHaveURL(/\/client\/dashboard/);
    await logoutViaUi(page);
    await page.goto('/client/dashboard');
    await expect(page).toHaveURL(/\/login/);
    assertNoCriticalErrors(errors, 'client-login');
  });

  test('Login artisan réussi', async ({ page }) => {
    await loginViaUi(page, USERS.artisan, 'artisan');
    await expect(page).toHaveURL(/\/artisan\//);
  });

  test('Login admin réussi', async ({ page }) => {
    await page.goto('/login?tab=client');
    await page.locator('#identifier').fill(USERS.admin.email);
    await page.locator('#password').fill(USERS.admin.password);
    await page.locator('#submit-btn').click();
    await page.waitForURL(/\/admin\//, { timeout: 30_000 });
    await expect(page).toHaveURL(/\/admin\/dashboard|\/admin\//);
  });

  test('Inscription client', async ({ page }) => {
    const stamp = Date.now();
    const email = `e2e.client.${stamp}@procheartisan.test`;
    await page.goto('/register/client');
    await expect(page.getByRole('heading', { name: /compte client/i })).toBeVisible();

    await page.locator('#firstName').fill('E2E');
    await page.locator('#lastName').fill('Client');
    await page.locator('#email').fill(email);
    await page.locator('#phone').fill('97001122');
    await page.locator('#password').fill('Password1');
    await page.locator('#confirmPassword').fill('Password1');
    await page.locator('#cguAccept').check();

    for (let attempt = 0; attempt < 6; attempt++) {
      const reg = page.waitForResponse(
        (r) => r.url().includes('/api/auth/register/client') && r.request().method() === 'POST',
      );
      await page.getByRole('button', { name: /Créer mon compte/i }).click();
      const res = await reg;
      if (res.status() === 429) {
        await page.waitForTimeout(12_000);
        continue;
      }
      expect(res.status()).toBeLessThan(500);
      if (res.ok()) {
        await page.waitForURL(/\/client\//, { timeout: 30_000 });
      } else {
        await expect(page.locator('p.font-body-sm.text-error').first()).toBeVisible();
      }
      return;
    }
    throw new Error('Register client rate-limited');
  });

  test('Inscription artisan (parcours multi-étapes)', async ({ page }) => {
    test.setTimeout(120_000);
    const stamp = Date.now();
    const email = `e2e.artisan.${stamp}@procheartisan.test`;
    await page.goto('/register/artisan');

    await page.locator('#input-prenom').fill('E2E');
    await page.locator('#input-nom').fill('Artisan');
    await page.locator('#input-email').fill(email);
    await page.locator('#input-phone').fill('97002233');
    await page.locator('#input-password').fill('Password1');
    await page.locator('#input-confirm').fill('Password1');
    await page.getByRole('button', { name: 'Continuer' }).click();

    await expect(page.locator('#input-business-name')).toBeVisible({ timeout: 15_000 });
    await page.locator('#input-business-name').fill(`Atelier E2E ${stamp}`);
    const profession = page.locator('#select-profession');
    await expect.poll(async () => profession.locator('option').count()).toBeGreaterThan(1);
    await profession.selectOption({ label: 'Plomberie' });
    await page.waitForTimeout(800);
    const experience = page.locator('#select-experience');
    if (await experience.count()) {
      await experience.selectOption({ index: 1 });
    }
    await page.locator('#textarea-description').fill('Artisan créé par Playwright pour tests E2E.');
    await page.getByRole('button', { name: 'Continuer' }).click();

    await expect(page.getByRole('heading', { name: /services proposez/i })).toBeVisible();
    const serviceBox = page.locator('input[type="checkbox"]').first();
    if (await serviceBox.isVisible().catch(() => false)) {
      await serviceBox.check();
    } else {
      await page.getByPlaceholder(/service personnalisé/i).fill(`Service E2E ${stamp}`);
      await page.getByRole('button', { name: /Ajouter/i }).first().click();
      await expect(page.getByText(`Service E2E ${stamp}`)).toBeVisible();
    }
    await page.getByRole('button', { name: 'Continuer' }).click();

    await expect(page.locator('#select-main-city')).toBeVisible({ timeout: 15_000 });
    const city = page.locator('#select-main-city');
    if ((await city.locator('option').count()) > 0) {
      await city.selectOption({ index: 0 });
    }
    await page.getByRole('button', { name: 'Continuer' }).click();

    const cgu = page.locator('input[type="checkbox"]').last();
    await expect(cgu).toBeVisible({ timeout: 15_000 });
    await cgu.check();

    for (let attempt = 0; attempt < 6; attempt++) {
      const reg = page.waitForResponse(
        (r) => r.url().includes('/api/auth/register/artisan') && r.request().method() === 'POST',
        { timeout: 60_000 },
      );
      await page.getByRole('button', { name: /Créer mon compte artisan/i }).click();
      const res = await reg;
      if (res.status() === 429) {
        await page.waitForTimeout(12_000);
        continue;
      }
      expect([200, 201, 422]).toContain(res.status());
      if (res.ok()) {
        await expect(page.getByText(/compte artisan|créé|en attente/i).first()).toBeVisible({ timeout: 20_000 });
      }
      return;
    }
    throw new Error('Register artisan rate-limited');
  });
});
