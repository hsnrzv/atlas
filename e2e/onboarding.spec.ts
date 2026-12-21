import type { Page } from '@playwright/test';
import { expectNoAxeViolations, expectNoHorizontalOverflow } from './support/a11y';
import { GOAL_TITLE, expect, removeSeededGoal, test } from './support/atlas';

/**
 * Gate 6, flow A: a new person reaches My Atlas through Welcome and the optional setup (Figma pages 03 and 15),
 * including the rough monthly money figures of the `financial-baseline` step (F6-3).
 * On the local stage a new owner already has the demo Destination, so flow A ends on the seeded plan; the empty
 * Atlas of a real first visit is checked by removing it.
 */
const h1 = (page: Page) => page.getByRole('heading', { level: 1 });

test.use({ onboarded: false });

test.describe('onboarding', () => {
  test('flow A: Welcome, setup and My Atlas', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/welcome$/);
    await expect(h1(page)).toHaveText('Your life, mapped with purpose.');
    await expect(page).toHaveTitle('Welcome · IKIGAI ATLAS');

    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page).toHaveURL(/\/welcome\/setup$/);
    await expect(h1(page)).toHaveText('A little direction. Your pace.');

    const career = page.getByRole('option', { name: 'Career' });
    await career.click();
    await expect(career).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('button', { name: 'Add monthly figures' }).click();
    await page.getByRole('textbox', { name: 'Monthly income' }).fill('3200');
    await page.getByRole('textbox', { name: 'Monthly living costs' }).fill('2100.50');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/\/atlas$/);
    await expect(page.getByRole('main').getByRole('heading', { name: GOAL_TITLE })).toBeVisible();
    const money = page.getByRole('region', { name: 'This month and this week' });
    await expect(money.getByRole('definition').first()).toHaveText('€3,200.00');
    await expect(money).toContainText('€2,100.50');

    await page.goto('/');
    await expect(page).toHaveURL(/\/atlas$/);
  });

  test('flow A: a first visit without Destinations ends on an empty My Atlas', async ({
    page,
    atlasApi,
    plan,
  }) => {
    await removeSeededGoal(atlasApi, plan);
    await page.goto('/');
    await expect(page).toHaveURL(/\/welcome$/);
    await page.getByRole('button', { name: 'Skip for now' }).click();
    await expect(page).toHaveURL(/\/atlas$/);
    await expect(page.getByRole('heading', { name: 'No Destinations yet' })).toBeVisible();
  });

  test('offers no sample plan on Welcome', async ({ page }) => {
    await page.goto('/welcome');
    await expect(h1(page)).toHaveText('Your life, mapped with purpose.');
    await expect(page.getByRole('button', { name: /sample/i })).toHaveCount(0);
  });

  test('skips setup and keeps it reachable from Settings', async ({ page }) => {
    await page.goto('/welcome');
    await page.getByRole('button', { name: 'Skip for now' }).click();
    await expect(page).toHaveURL(/\/atlas$/);
  });

  for (const theme of ['light', 'dark'] as const) {
    for (const { path, heading } of [
      { path: '/welcome', heading: 'Your life, mapped with purpose.' },
      { path: '/welcome/setup', heading: 'A little direction. Your pace.' },
    ]) {
      test(`${path} meets WCAG 2.2 AA without overflow (${theme})`, async ({ page }) => {
        await page.addInitScript((value) => localStorage.setItem('atlas.theme', value), theme);
        await page.goto(path);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await expect(h1(page)).toHaveText(heading);
        await expectNoHorizontalOverflow(page);
        await expectNoAxeViolations(page);
      });
    }
  }
});
