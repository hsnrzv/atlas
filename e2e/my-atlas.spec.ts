import type { Page } from '@playwright/test';
import { expectNoAxeViolations, expectNoHorizontalOverflow } from './support/a11y';
import {
  GOAL_TITLE,
  expect,
  removeSeededGoal,
  simulateApi,
  test,
  type ApiFailure,
  type AtlasContext,
} from './support/atlas';

/** Gate 4: My Atlas (Figma page 05) in its Overview, Empty, Loading and Error states, both themes. */
const THEMES = ['light', 'dark'] as const;

type State = 'seeded' | 'empty' | ApiFailure;

const STATES: readonly { mode: State; heading: string }[] = [
  { mode: 'seeded', heading: 'Your next chapter.' },
  { mode: 'empty', heading: 'Your next chapter.' },
  { mode: 'loading', heading: 'Opening your Atlas.' },
  { mode: 'error', heading: 'Your plan is still yours.' },
];

const h1 = (page: Page) => page.getByRole('main').getByRole('heading', { level: 1 });

async function openAtlas(
  { page, atlasApi, plan }: AtlasContext,
  mode: State,
  theme?: (typeof THEMES)[number],
) {
  if (theme) {
    await page.addInitScript((value) => localStorage.setItem('atlas.theme', value), theme);
  }
  if (mode === 'empty') {
    await removeSeededGoal(atlasApi, plan);
  } else if (mode !== 'seeded') {
    await simulateApi(page, mode);
  }
  await page.goto('/atlas');
  if (theme) {
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
  }
}

test.describe('My Atlas', () => {
  test('shows the seeded plan', async ({ page, atlasApi, plan }) => {
    await openAtlas({ page, atlasApi, plan }, 'seeded');
    const main = page.getByRole('main');

    await expect(h1(page)).toHaveText('Your next chapter.');
    await expect(main.getByText('Sample plan')).toHaveCount(0);
    await expect(main.getByRole('heading', { name: GOAL_TITLE })).toBeVisible();
    await expect(
      main.getByRole('progressbar', { name: 'Destination progress' }).first(),
    ).toHaveAttribute('aria-valuetext', /%/);
    await expect(main.getByRole('heading', { level: 3, name: 'Submit application' })).toBeVisible();
    await expect(main.getByRole('region', { name: 'At a glance' })).toContainText(
      'Active destination',
    );
    await expect(main.getByText('Confirm programme requirements')).toBeVisible();

    await main.getByRole('link', { name: 'Explore next waypoint' }).click();
    await expect(page).toHaveURL(/\/waypoints$/);
  });

  test('offers the first Destination when there is none', async ({ page, atlasApi, plan }) => {
    await openAtlas({ page, atlasApi, plan }, 'empty');
    await expect(page.getByRole('heading', { name: 'No Destinations yet' })).toBeVisible();
    await page.getByRole('link', { name: 'Create Destination' }).click();
    await expect(page).toHaveURL(/\/destinations$/);
  });

  test('announces loading', async ({ page, atlasApi, plan }) => {
    await openAtlas({ page, atlasApi, plan }, 'loading');
    await expect(h1(page)).toHaveText('Opening your Atlas.');
    await expect(page.getByRole('status')).toHaveAttribute('aria-busy', 'true');
  });

  test('shows the error with Retry', async ({ page, atlasApi, plan }) => {
    await openAtlas({ page, atlasApi, plan }, 'error');
    await expect(page.getByRole('alert')).toContainText('We couldn’t refresh your Atlas');
    await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible();
  });

  test('keeps the last saved plan when a refresh fails', async ({ page, atlasApi, plan }) => {
    await openAtlas({ page, atlasApi, plan }, 'refresh-error');
    await expect(h1(page)).toHaveText('Your next chapter.');

    const nav = page.getByRole('navigation', { name: 'Primary' });
    await nav.getByRole('link', { name: 'Destinations' }).click();
    await expect(page).toHaveURL(/\/destinations$/);
    await nav.getByRole('link', { name: 'My Atlas' }).click();

    await expect(h1(page)).toHaveText('Your plan is still yours.');
    await expect(h1(page)).toBeFocused();
    const saved = page.getByRole('region', { name: /Complete an online Master’s degree/ });
    await expect(saved).toContainText('Last saved plan');
    await expect(saved).toContainText('Next: Submit application · December 2026');
  });

  test('keeps focus on the heading when the plan arrives', async ({ page }) => {
    await page.goto('/destinations');
    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'My Atlas' })
      .click();
    await expect(h1(page)).toHaveText('Your next chapter.');
    await expect(h1(page)).toBeFocused();
  });
});

for (const theme of THEMES) {
  for (const state of STATES) {
    test(`My Atlas ${state.mode} meets WCAG 2.2 AA without overflow (${theme})`, async ({
      page,
      atlasApi,
      plan,
    }) => {
      await openAtlas({ page, atlasApi, plan }, state.mode, theme);
      await expect(h1(page)).toHaveText(state.heading);
      await expectNoHorizontalOverflow(page);
      await expectNoAxeViolations(page);
    });
  }
}

test.describe('My Atlas at tablet width', () => {
  test.use({ viewport: { width: 768, height: 1024 } });

  test('fits without horizontal overflow and meets WCAG 2.2 AA', async ({
    page,
    atlasApi,
    plan,
  }, testInfo) => {
    test.skip(
      testInfo.project.name === 'mobile-chromium',
      'The mobile project covers the phone layout.',
    );
    await openAtlas({ page, atlasApi, plan }, 'seeded');
    await expect(h1(page)).toHaveText('Your next chapter.');
    await expectNoHorizontalOverflow(page);
    await expectNoAxeViolations(page);
  });
});
