import { expect, test } from '@playwright/test';
import { SIGNED_IN } from './auth-state';

/**
 * F9-10: signs the e2e user in once per run through `/sign-in` and Microsoft Entra's hosted pages, the way a person
 * does, and keeps the session for the other projects. Never retried: Entra locks the account after repeated wrong
 * passwords (atlas-infra runbook azure-environments §2.1 step 5). The config turns traces and the HTML report off
 * for this run, because both would record the password.
 */
test('the e2e user signs in through /sign-in', async ({ page, baseURL }) => {
  const email = process.env['ATLAS_E2E_EMAIL'] ?? '';
  const password = process.env['ATLAS_E2E_PASSWORD'] ?? '';
  const stage = new URL(baseURL ?? '').origin;

  await page.goto('/atlas');
  await expect(page).toHaveURL(`${stage}/sign-in?returnTo=%2Fatlas`);
  await page.getByRole('link', { name: 'Sign in' }).click();

  const emailField = page.getByRole('textbox', { name: 'Email address' });
  await expect(emailField).toBeVisible();
  await emailField.fill(email);
  await page.getByRole('button', { name: 'Next' }).click();

  const passwordField = page.locator('input[type="password"]');
  await expect(passwordField).toBeVisible();
  await passwordField.fill(password);
  await passwordField.press('Enter');

  // Entra may ask "Stay signed in?"; the answer does not matter for one run.
  const staySignedIn = page.getByRole('button', { name: 'No', exact: true });
  await expect(async () => {
    if (await staySignedIn.isVisible()) {
      await staySignedIn.click();
    }
    expect(new URL(page.url()).origin).toBe(stage);
  }, 'back on the test stage after sign-in').toPass({ timeout: 60_000 });

  // `returnTo` brings the user back; a new account goes through onboarding first.
  await expect(page).toHaveURL(/\/(atlas|welcome)$/);
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
  await expect
    .poll(async () => (await page.context().cookies()).map(({ name }) => name))
    .toEqual(expect.arrayContaining(['__Host-atlas-session', 'XSRF-TOKEN']));
  await page.context().storageState({ path: SIGNED_IN });
});
