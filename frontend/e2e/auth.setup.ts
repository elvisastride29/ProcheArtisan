import { test as setup, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { USERS } from './helpers/users';

const authDir = path.join(__dirname, '.auth');

setup.beforeAll(() => {
  fs.mkdirSync(authDir, { recursive: true });
});

async function authenticate(email: string, password: string, outFile: string, page: import('@playwright/test').Page) {
  await page.goto('/');
  let lastStatus = 0;
  for (let attempt = 0; attempt < 10; attempt++) {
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
      return { ok: true as const };
    }, { email, password });

    if (result.ok) {
      await page.context().storageState({ path: outFile });
      return;
    }
    lastStatus = result.status;
    if (result.status === 429) {
      await page.waitForTimeout(12_000);
      continue;
    }
    break;
  }
  throw new Error(`Unable to authenticate ${email} (last status ${lastStatus})`);
}

setup('auth as client', async ({ page }) => {
  await authenticate(USERS.client.email, USERS.client.password, path.join(authDir, 'client.json'), page);
  expect(fs.existsSync(path.join(authDir, 'client.json'))).toBeTruthy();
});

setup('auth as artisan', async ({ page }) => {
  await authenticate(USERS.artisan.email, USERS.artisan.password, path.join(authDir, 'artisan.json'), page);
});

setup('auth as admin', async ({ page }) => {
  await authenticate(USERS.admin.email, USERS.admin.password, path.join(authDir, 'admin.json'), page);
});

setup('auth as plombier premium', async ({ page }) => {
  await authenticate(
    USERS.plombierPremium.email,
    USERS.plombierPremium.password,
    path.join(authDir, 'plombier-premium.json'),
    page,
  );
});
