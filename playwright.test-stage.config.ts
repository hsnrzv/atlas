import { defineConfig, devices } from '@playwright/test';
import { SIGNED_IN } from './e2e/test-stage/auth-state';

const BASE_URL = process.env['ATLAS_STAGE_URL'] ?? 'https://test.myatlas.dev';
const CI = !!process.env['CI'];

for (const name of ['ATLAS_E2E_EMAIL', 'ATLAS_E2E_PASSWORD']) {
  if (!process.env[name]) {
    throw new Error(
      `${name} is required: the e2e user of the test tenant (atlas-infra runbook azure-environments §2.1 step 5). ` +
        'ATLAS_E2E_EMAIL=… ATLAS_E2E_PASSWORD=… npm run e2e:test-stage',
    );
  }
}

/**
 * Acceptance checks against the deployed test stage (F4-6, F9-10), not the dev server: the published images behind
 * the Ingress, with the backend's BFF session. `sign-in` signs the e2e user in once through `/sign-in` and Microsoft
 * Entra's hosted pages and keeps the session in {@link SIGNED_IN}; the specs run with it, and `sign-out` ends it after
 * them. The e2e user is one owner for every run and there is no demo data outside the local stage, so the specs create
 * and delete their own data, one at a time. Runs in GitHub Actions (`e2e-test-stage.yml`) and from a workstation with
 * `npm run e2e:test-stage`.
 *
 * The password is typed into Entra's page, and both traces and the HTML report record typed values, so neither is
 * written in CI; failures keep a screenshot. Nothing retries: Entra locks the account after repeated failed sign-ins.
 */
export default defineConfig({
  testDir: './e2e/test-stage',
  fullyParallel: false,
  workers: 1,
  forbidOnly: true,
  retries: 0,
  reporter: CI ? [['github'], ['list']] : 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: BASE_URL,
    trace: CI ? 'off' : 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'sign-in',
      testMatch: /sign-in\.setup\.ts$/,
      teardown: 'sign-out',
      use: { trace: 'off' },
    },
    {
      name: 'desktop-chromium',
      dependencies: ['sign-in'],
      use: { storageState: SIGNED_IN },
    },
    {
      name: 'sign-out',
      testMatch: /sign-out\.teardown\.ts$/,
    },
  ],
});
