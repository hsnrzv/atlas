import { ANONYMOUS, expect, test } from './stage';

/** F9-4 and F9-10 on the deployed stage: what a visitor without a session sees. Nothing is submitted to Entra. */
test.use({ storageState: ANONYMOUS });

test('a visitor without a session lands on /sign-in, keeping the page', async ({
  page,
  baseURL,
}) => {
  const stage = new URL(baseURL ?? '').origin;
  await page.goto('/destinations');
  await expect(page).toHaveURL(`${stage}/sign-in?returnTo=%2Fdestinations`);
  await expect(page).toHaveTitle('Sign in · IKIGAI ATLAS');
  await expect(page.getByRole('link', { name: 'Sign in' })).toHaveAttribute(
    'href',
    '/api/auth/login?returnTo=%2Fdestinations',
  );
});

test('Create account opens Entra’s sign-up page', async ({ page }) => {
  await page.goto('/sign-in');
  await page.getByRole('link', { name: 'Create account' }).click();
  await expect(page.getByRole('heading', { name: 'Create account' })).toBeVisible();
  expect(new URL(page.url()).hostname).toMatch(/\.ciamlogin\.com$/);
});

test('a cancelled sign-in is explained', async ({ page }) => {
  await page.goto('/sign-in?authError=access_denied');
  await expect(page.getByRole('alert')).toHaveText('Sign-in was cancelled.');
});
