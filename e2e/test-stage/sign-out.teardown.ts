import { expect, test } from '@playwright/test';
import { SIGNED_IN } from './auth-state';

test.use({ storageState: SIGNED_IN });

/**
 * F9-10: signing out ends the session on the backend and at Entra, and the app shows `/sign-in`. It runs as the
 * teardown of `sign-in.setup.ts`, after every other test, because it ends the session they share.
 */
test('the e2e user signs out from the account menu', async ({ page, baseURL }) => {
  const stage = new URL(baseURL ?? '').origin;
  await page.goto('/atlas');
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();

  await page.getByRole('button', { name: 'Account and appearance' }).click();
  await page.getByRole('menuitem', { name: 'Sign out' }).click();

  // Entra's logout returns to `/`, which shows `/sign-in` to a visitor without a session.
  await expect(page).toHaveURL(`${stage}/sign-in`, { timeout: 30_000 });
  await expect(page.getByRole('link', { name: 'Create account' })).toBeVisible();

  const me = await page.request.get('/api/v1/me');
  expect(me.status()).toBe(401);
  await page.goto('/steps');
  await expect(page).toHaveURL(`${stage}/sign-in?returnTo=%2Fsteps`);
});
