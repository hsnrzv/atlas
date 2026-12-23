import type { Page } from '@playwright/test';
import {
  addGoalImpact,
  addMoneyAndTime,
  expect,
  pinToday,
  test,
  type SeededPlan,
} from '../support/atlas';

/**
 * A-2: full-page screenshots of the key pages at the mobile and desktop Figma frame widths in both themes, showing
 * the plan the local backend seeds for each test's owner; My Atlas, Money and Time also show a Money baseline and a
 * Time setup (`addMoneyAndTime`). Update baselines after an approved visual change with
 * `npm run e2e:visual -- --update-snapshots` (backend running on the local stage).
 */
interface Shot {
  name: string;
  path: string | ((plan: SeededPlan) => string);
  onboarded?: false;
  /** Adds the Money and Time data, which other pages do not show. */
  moneyAndTime?: true;
}
const PAGES: readonly Shot[] = [
  { name: 'design-foundation', path: '/_design' },
  { name: 'welcome', path: '/welcome', onboarded: false },
  { name: 'my-atlas', path: '/atlas', moneyAndTime: true },
  { name: 'destinations', path: '/destinations' },
  { name: 'destination', path: (plan) => plan.goalPath },
  { name: 'waypoint', path: (plan) => plan.waypoint('Submit application') },
  { name: 'step', path: (plan) => plan.step('Draft personal statement') },
  { name: 'journey', path: '/journey' },
  { name: 'connections', path: '/connections' },
  { name: 'money', path: '/money', moneyAndTime: true },
  { name: 'time', path: '/time', moneyAndTime: true },
  { name: 'awards', path: '/awards' },
  { name: 'dimensions', path: '/dimensions' },
  { name: 'settings', path: '/settings' },
];

const LAYOUTS = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'desktop', width: 1440, height: 900 },
] as const;

/** Relative dates ("in 3 months") and the Journey window depend on today, in the browser and in the backend. */
const TODAY = new Date('2026-11-16T09:00:00');
const TODAY_DATE = '2026-11-16';

async function settle(page: Page, mobile: boolean): Promise<void> {
  await expect(page.locator('main h1, h1').first()).toBeVisible();
  // The shell picks its layout from a breakpoint observer; wait until it matches the viewport.
  const shell = page.locator('atlas-app-shell');
  if ((await shell.count()) > 0) {
    await expect(shell.locator(mobile ? '.bottom-nav' : 'atlas-sidebar')).toBeVisible();
    await expect(shell.locator(mobile ? 'atlas-sidebar' : '.bottom-nav')).toHaveCount(0);
  }
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle');
}

for (const layout of LAYOUTS) {
  test.describe(`${layout.name} (${layout.width} px)`, () => {
    test.use({ viewport: { width: layout.width, height: layout.height } });

    for (const theme of ['light', 'dark'] as const) {
      for (const { name, path, onboarded, moneyAndTime } of PAGES) {
        test.describe(() => {
          test.use({ onboarded: onboarded ?? true });

          test(`${name} in ${theme}`, async ({ page, atlasApi, plan }) => {
            await page.clock.setFixedTime(TODAY);
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await page.addInitScript((value) => localStorage.setItem('atlas.theme', value), theme);
            await addGoalImpact(atlasApi, plan);
            if (moneyAndTime) {
              await addMoneyAndTime(atlasApi, plan);
            }
            await pinToday(page, TODAY_DATE);
            await page.goto(typeof path === 'string' ? path : path(plan));
            await settle(page, layout.width < 768);
            await expect(page).toHaveScreenshot(`${name}-${layout.name}-${theme}.png`, {
              fullPage: true,
            });
          });
        });
      }
    }
  });
}
