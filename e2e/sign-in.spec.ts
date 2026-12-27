import { expect, test, type Page } from '@playwright/test';
import { expectNoAxeViolations, expectNoHorizontalOverflow } from './support/a11y';

/**
 * F9-4: the public sign-in page. The development server has accounts off (its backend signs every request in as the
 * local identity), so this checks the page itself; signing in through Microsoft Entra is covered by the test-stage
 * suite (e2e/test-stage).
 */
const h1 = (page: Page) => page.getByRole('heading', { level: 1 });

test.describe('sign-in page', () => {
  test('sends both choices to the backend with the page to return to', async ({ page }) => {
    await page.goto('/sign-in?returnTo=%2Fsteps');
    await expect(page).toHaveTitle('Sign in · IKIGAI ATLAS');
    await expect(h1(page)).toHaveText('Your life, mapped with purpose.');
    await expect(page.getByRole('link', { name: 'Create account' })).toHaveAttribute(
      'href',
      '/api/auth/signup?returnTo=%2Fsteps',
    );
    await expect(page.getByRole('link', { name: 'Sign in' })).toHaveAttribute(
      'href',
      '/api/auth/login?returnTo=%2Fsteps',
    );
    await expect(page.getByRole('alert')).toHaveCount(0);
  });

  test('explains a cancelled sign-in until it is dismissed', async ({ page }) => {
    await page.goto('/sign-in?authError=access_denied');
    await expect(page.getByRole('alert')).toHaveText('Sign-in was cancelled.');
    await page.getByRole('button', { name: 'Dismiss message' }).click();
    await expect(page.getByRole('alert')).toHaveCount(0);
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`meets WCAG 2.2 AA without overflow (${theme})`, async ({ page }) => {
      await page.addInitScript((value) => localStorage.setItem('atlas.theme', value), theme);
      await page.goto('/sign-in?authError=sign_in_failed');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.getByRole('alert')).toHaveText('Sign-in failed. Try again.');
      await expectNoHorizontalOverflow(page);
      await expectNoAxeViolations(page);
    });
  }
});
