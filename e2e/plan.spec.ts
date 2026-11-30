import type { Page } from '@playwright/test';
import { expectNoAxeViolations, expectNoHorizontalOverflow } from './support/a11y';
import { GOAL_TITLE, expect, removeSeededGoal, test, type SeededPlan } from './support/atlas';

/**
 * Gate 5: Destinations, Waypoints and Steps (Figma pages 06–08), flows B–D and every page in both themes, against
 * the plan the local backend seeds for each test's owner.
 */
const APPLICATION = 'Submit application';
const STATEMENT = 'Draft personal statement';

const h1 = (page: Page) => page.getByRole('main').getByRole('heading', { level: 1 });

test.describe('Destinations, Waypoints and Steps', () => {
  test('flow C: from a Destination down to a Step and back', async ({ page, plan }) => {
    await page.goto('/destinations');
    const main = page.getByRole('main');
    await expect(h1(page)).toHaveText('Choose what matters');

    await main.getByRole('link', { name: GOAL_TITLE, exact: true }).click();
    await expect(h1(page)).toHaveText(GOAL_TITLE);
    await expect(main.getByRole('progressbar', { name: 'Destination progress' })).toHaveAttribute(
      'aria-valuetext',
      /^\d+(\.\d+)?% · /,
    );

    await main.getByRole('link', { name: 'Submit application' }).click();
    await expect(page).toHaveURL(new RegExp(`${plan.waypoint(APPLICATION)}$`));
    await expect(h1(page)).toHaveText('Submit application');
    await expect(page).toHaveTitle('Submit application · Waypoint · IKIGAI ATLAS');

    await main.getByRole('link', { name: 'Draft personal statement' }).click();
    await expect(page).toHaveURL(new RegExp(`${plan.step(STATEMENT)}$`));
    await expect(h1(page)).toHaveText('Draft personal statement');

    await main.getByRole('link', { name: 'Back to Steps' }).click();
    await expect(page).toHaveURL(/\/steps\?/);
    await expect(main.getByRole('heading', { level: 2, name: 'Submit application' })).toBeVisible();
    await expect(main.getByRole('status').filter({ hasText: 'Showing' })).toHaveText(
      'Showing 5 of 5 Steps',
    );
  });

  test('flow B: create a Destination', async ({ page }) => {
    await page.goto('/destinations');
    await expect(h1(page)).toHaveText('Choose what matters');
    await page.getByRole('button', { name: 'Add destination' }).first().click();

    const dialog = page.getByRole('dialog', { name: 'Create destination' });
    await expect(dialog.getByRole('button', { name: /sample/i })).toHaveCount(0);
    const name = 'Run a half marathon';
    await dialog.getByRole('textbox', { name: 'Name' }).fill(name);
    await dialog.getByRole('combobox', { name: 'Life Dimension' }).press('Enter');
    await page.getByRole('option', { name: 'Health' }).click();
    await dialog.getByRole('button', { name: 'Create destination' }).click();

    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/destinations\/[^/?]+$/);
    await expect(h1(page)).toHaveText(name);
  });

  test('adds and edits a Step on its Waypoint', async ({ page, plan }) => {
    await page.goto(plan.waypoint(APPLICATION));
    const main = page.getByRole('main');
    await expect(h1(page)).toHaveText('Submit application');

    await main.getByRole('button', { name: 'Add Step' }).click();
    const add = page.getByRole('dialog', { name: 'Add Step' });
    await add.getByRole('textbox', { name: 'Title' }).fill('Book a proofreader');
    await add.getByRole('button', { name: 'Save' }).click();
    await expect(add).toBeHidden();
    await expect(main.getByRole('link', { name: 'Book a proofreader' })).toBeVisible();

    await main.getByRole('button', { name: 'Edit Book a proofreader' }).click();
    const edit = page.getByRole('dialog', { name: 'Edit Step' });
    await edit.getByRole('textbox', { name: 'Title' }).fill('Book a proofreader early');
    await edit.getByRole('button', { name: 'Save' }).click();
    await expect(edit).toBeHidden();
    await expect(main.getByRole('link', { name: 'Book a proofreader early' })).toBeVisible();
  });

  test('drills into a nested Waypoint and back', async ({ page, plan }) => {
    await page.goto(plan.waypoint(APPLICATION));
    const main = page.getByRole('main');
    await expect(h1(page)).toHaveText('Submit application');

    await main.getByRole('button', { name: 'Add Waypoint' }).click();
    const add = page.getByRole('dialog', { name: 'Add Waypoint' });
    await add.getByRole('textbox', { name: 'Title' }).fill('Prepare references');
    await add.getByRole('button', { name: 'Save' }).click();
    await expect(add).toBeHidden();

    await main.getByRole('link', { name: 'Prepare references' }).click();
    await expect(h1(page)).toHaveText('Prepare references');
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText(
      'Submit application',
    );

    await main.getByRole('link', { name: 'Back to Submit application' }).click();
    await expect(page).toHaveURL(new RegExp(`${plan.waypoint(APPLICATION)}$`));
    await expect(h1(page)).toHaveText('Submit application');
  });

  test('flow D: mark a Step complete and see the derived progress', async ({ page, plan }) => {
    await page.goto(plan.step(STATEMENT));
    const main = page.getByRole('main');
    await expect(h1(page)).toHaveText('Draft personal statement');

    await main.getByRole('button', { name: 'Mark complete' }).click();
    await expect(
      main.getByText(
        /^Draft personal statement marked complete\. Submit application is now 60%\. Destination progress is now \d+(\.\d+)?%\.$/,
      ),
    ).toBeVisible();
    await expect(main.getByRole('button', { name: 'Reopen Step' })).toBeVisible();

    await main.getByRole('link', { name: 'View updated waypoint' }).click();
    await expect(h1(page)).toHaveText('Submit application');
    await expect(main.getByRole('progressbar', { name: 'Waypoint progress' })).toHaveAttribute(
      'aria-valuetext',
      /^60% · /,
    );
  });

  test('shows the new progress when returning to a Waypoint after completing a Step', async ({
    page,
    plan,
  }) => {
    await page.goto(plan.waypoint(APPLICATION));
    const main = page.getByRole('main');
    await expect(h1(page)).toHaveText('Submit application');
    const progress = main.getByRole('progressbar', { name: 'Waypoint progress' });
    await expect(progress).toHaveAttribute('aria-valuetext', /^40% · /);

    await main
      .getByRole('link', { name: /Draft personal statement/ })
      .first()
      .click();
    await expect(h1(page)).toHaveText('Draft personal statement');
    await main.getByRole('button', { name: 'Mark complete' }).click();
    await expect(main.getByRole('button', { name: 'Reopen Step' })).toBeVisible();

    await main.getByRole('link', { name: 'View updated waypoint' }).click();
    await expect(h1(page)).toHaveText('Submit application');
    await expect(progress).toHaveAttribute('aria-valuetext', /^60% · /);
  });

  test('explains why a Step is blocked', async ({ page, plan }) => {
    await page.goto(plan.step('Submit the application'));
    const main = page.getByRole('main');
    await expect(h1(page)).toHaveText('Submit the application');
    await expect(main.getByRole('button', { name: 'Mark complete' })).toHaveCount(0);
    await expect(main.getByText('Review application checklist').first()).toBeVisible();
  });
});

const PAGES = [
  { name: '/destinations', path: () => '/destinations', heading: 'Choose what matters' },
  { name: 'a Destination', path: (plan: SeededPlan) => plan.goalPath, heading: GOAL_TITLE },
  { name: '/waypoints', path: () => '/waypoints', heading: 'Move toward your goal' },
  {
    name: 'a Waypoint',
    path: (plan: SeededPlan) => plan.waypoint(APPLICATION),
    heading: APPLICATION,
  },
  { name: '/steps', path: () => '/steps', heading: 'Take the next step' },
  { name: 'a Step', path: (plan: SeededPlan) => plan.step(STATEMENT), heading: STATEMENT },
] as const;

for (const theme of ['light', 'dark'] as const) {
  for (const { name, path, heading } of PAGES) {
    test(`${name} meets WCAG 2.2 AA without overflow (${theme})`, async ({ page, plan }) => {
      await page.addInitScript((value) => localStorage.setItem('atlas.theme', value), theme);
      await page.goto(path(plan));
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(h1(page)).toHaveText(heading);
      await expectNoHorizontalOverflow(page);
      await expectNoAxeViolations(page);
    });
  }
}

for (const path of ['/destinations', '/waypoints', '/steps']) {
  test(`${path} empty state meets WCAG 2.2 AA`, async ({ page, atlasApi, plan }) => {
    await removeSeededGoal(atlasApi, plan);
    await page.goto(path);
    await expect(page.getByRole('heading', { name: 'No Destinations yet' })).toBeVisible();
    await expectNoAxeViolations(page);
  });
}
