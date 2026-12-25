import { expect, test } from '@playwright/test';

test.describe('Responsive', () => {
  test('Accueil utilisable sur le viewport courant', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return {
        scrollWidth: doc.scrollWidth,
        clientWidth: doc.clientWidth,
        overflowX: doc.scrollWidth - doc.clientWidth,
      };
    });
    // Allow small scrollbar/rounding tolerance.
    expect(overflow.overflowX).toBeLessThan(40);
  });

  test('Login formulaire lisible', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('#auth-form')).toBeVisible();
    await expect(page.locator('#submit-btn')).toBeVisible();
  });

  test('Menu / navigation mobile ou desktop', async ({ page }) => {
    await page.goto('/');
    const navLink = page.getByRole('link', { name: /Trouver un artisan|Contact|Accueil/i }).first();
    const menuBtn = page.getByRole('button', { name: /menu|ouvrir|navigation/i });
    const visibleNav = await navLink.isVisible().catch(() => false);
    const visibleMenu = await menuBtn.isVisible().catch(() => false);
    expect(visibleNav || visibleMenu).toBeTruthy();
  });
});
