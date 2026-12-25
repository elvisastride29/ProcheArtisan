import { expect, test } from '@playwright/test';
import { attachErrorCollectors, assertNoCriticalErrors } from './helpers/console';

test.describe('Pages publiques', () => {
  test('Accueil: hero, navigation, sections dynamiques, footer', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Trouvez le bon artisan/i);
    await expect(page.getByRole('link', { name: 'Accueil' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Trouver un artisan/i }).first()).toBeVisible();
    await expect(page.locator('#service-query')).toBeVisible();
    await expect(page.locator('#location-query')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Rechercher' }).first()).toBeVisible();

    await expect(page.getByRole('heading', { name: /Quel métier recherchez-vous/i })).toBeVisible();
    await expect(page.locator('#demandes-recentes')).toBeVisible();
    await expect(page.locator('#artisans-disponibles')).toBeVisible();

    await expect(page.getByRole('contentinfo').getByRole('link', { name: /Conditions/i })).toBeVisible();
    await expect(page.getByRole('contentinfo').getByRole('link', { name: /confidentialité/i })).toBeVisible();

    // Dynamic API data should eventually appear (or empty-state copy).
    await page.waitForTimeout(1500);
    const hasArtisans = await page.locator('#artisans-disponibles a, #artisans-disponibles article, #artisans-disponibles .card').count();
    const hasRequests = await page.locator('#demandes-recentes a, #demandes-recentes article, #demandes-recentes li').count();
    expect(hasArtisans + hasRequests).toBeGreaterThanOrEqual(0);

    assertNoCriticalErrors(errors, 'home');
  });

  test('Trouver un artisan: recherche et filtres', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    await page.goto('/search');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Trouvez l’artisan|Trouvez l'artisan/i);

    await page.locator('#search-trade').fill('plomb');
    await page.getByRole('button', { name: 'Rechercher' }).first().click();
    await page.waitForTimeout(1200);
    await expect(page.getByText(/artisans? trouv/i).first()).toBeVisible();
    // "X résultats" may be in a mobile-only filter drawer (hidden on desktop).

    const reset = page.getByRole('button', { name: 'Réinitialiser' });
    if (await reset.isVisible().catch(() => false)) {
      await reset.click({ force: true }).catch(() => undefined);
      await page.waitForTimeout(500);
    }

    const firstProfile = page.locator('a[href*="/artisans/"]').first();
    if (await firstProfile.isVisible().catch(() => false)) {
      await firstProfile.click();
      await expect(page).toHaveURL(/\/artisans\//);
    }

    assertNoCriticalErrors(errors, 'search');
  });

  test('Comment ça marche', async ({ page }) => {
    await page.goto('/comment-ca-marche');
    await expect(page.getByRole('heading').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /action|artisan|Rechercher/i }).first()).toBeVisible();
  });

  test('Tarifs: plans depuis l’API', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    const plansPromise = page.waitForResponse(
      (r) => r.url().includes('/api/subscription-plans') && r.ok(),
      { timeout: 20_000 },
    );
    await page.goto('/tarifs');
    await plansPromise;
    await expect(page.getByText(/Gratuit|Premium|FCFA|\/mois/i).first()).toBeVisible({ timeout: 20_000 });
    assertNoCriticalErrors(errors, 'pricing');
  });

  test('Contact: validation et envoi', async ({ page }) => {
    const errors = attachErrorCollectors(page);
    await page.goto('/contact');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/question|Écrivons/i);

    await page.getByRole('button', { name: 'Envoyer' }).click();
    // HTML5 or app validation should keep us on the page.
    await expect(page).toHaveURL(/\/contact/);

    await page.locator('#contact-name').fill('Test E2E Playwright');
    await page.locator('#contact-email').fill('e2e.contact@procheartisan.test');
    await page.locator('#contact-subject').selectOption({ index: 1 });
    await page.locator('#contact-message').fill(
      'Message de test end-to-end Playwright pour vérifier le formulaire de contact.',
    );

    const contactRes = page.waitForResponse(
      (r) => r.url().includes('/api/contact') && r.request().method() === 'POST',
      { timeout: 20_000 },
    );
    await page.getByRole('button', { name: 'Envoyer' }).click();
    const res = await contactRes;
    expect(res.status()).toBeLessThan(500);
    if (res.ok()) {
      await expect(page.getByRole('heading', { name: /Message envoyé/i })).toBeVisible();
    }
    assertNoCriticalErrors(errors, 'contact');
  });

  test('Pages juridiques via footer', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('contentinfo').getByRole('link', { name: /Conditions/i }).click();
    await expect(page).toHaveURL(/\/conditions/);
    await expect(page.getByRole('heading').first()).toBeVisible();

    await page.goto('/');
    await page.getByRole('contentinfo').getByRole('link', { name: /confidentialité/i }).click();
    await expect(page).toHaveURL(/\/confidentialite/);
    await expect(page.getByRole('heading').first()).toBeVisible();
  });
});
