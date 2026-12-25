import { expect, type Page } from '@playwright/test';
import type { DemoUser } from './users';

export async function clearSession(page: Page): Promise<void> {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.removeItem('pa_token');
    localStorage.removeItem('pa_user');
  });
}

export async function loginViaUi(page: Page, user: DemoUser, tab?: 'client' | 'artisan'): Promise<void> {
  const preferredTab = tab ?? (user.role === 'artisan' ? 'artisan' : 'client');
  await page.goto(`/login?tab=${preferredTab}`);
  await expect(page.locator('#auth-form')).toBeVisible();

  if (preferredTab === 'artisan') {
    await page.locator('#tab-artisan').click();
  } else {
    await page.locator('#tab-client').click();
  }

  await page.locator('#identifier').fill(user.email);
  await page.locator('#password').fill(user.password);

  for (let attempt = 0; attempt < 6; attempt++) {
    await page.locator('#submit-btn').click();
    try {
      await page.waitForURL((url) => !url.pathname.includes('/login'), { timeout: 12_000 });
      return;
    } catch {
      const rateLimited = await page.getByText(/Too Many|trop de tentatives|réessayez/i).isVisible().catch(() => false);
      const errorVisible = await page.locator('p.font-body-sm.text-error').isVisible().catch(() => false);
      if (rateLimited || errorVisible) {
        await page.waitForTimeout(12_000);
        continue;
      }
      throw new Error(`Login UI failed for ${user.email}`);
    }
  }
  throw new Error(`Login UI rate-limited for ${user.email}`);
}

/** Prefer storageState in specs. This helper retries on HTTP 429. */
export async function loginViaApi(page: Page, user: DemoUser): Promise<void> {
  await page.goto('/');
  for (let attempt = 0; attempt < 8; attempt++) {
    const result = await page.evaluate(async ({ email, password }) => {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { ok: false as const, status: res.status, body };
      }
      localStorage.setItem('pa_token', body.token);
      localStorage.setItem('pa_user', JSON.stringify(body.user));
      return { ok: true as const, role: body.user?.role as string };
    }, user);

    if (result.ok) {
      return;
    }
    if (result.status === 429) {
      await page.waitForTimeout(12_000);
      continue;
    }
    expect(result.ok, `Login API failed for ${user.email}: ${JSON.stringify(result)}`).toBe(true);
  }
  throw new Error(`Login API rate-limited for ${user.email}`);
}

export async function logoutViaUi(page: Page): Promise<void> {
  const logout = page.getByRole('button', { name: /D[ée]connexion/i }).first();
  if (await logout.isVisible().catch(() => false)) {
    await logout.click();
    await page.waitForURL(/\/login|\/$/, { timeout: 15_000 });
  } else {
    await clearSession(page);
  }
}
