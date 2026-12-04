import { defineConfig, devices } from '@playwright/test';

const BASE_URL = process.env['ATLAS_STAGE_URL'] ?? 'https://test.myatlas.dev';
const TOKEN = process.env['ATLAS_TOKEN'];

if (!TOKEN) {
  throw new Error(
    'ATLAS_TOKEN is required: ATLAS_TOKEN="$(../atlas-infra/scripts/test-token.sh)" npm run e2e:test-stage',
  );
}

/**
 * Acceptance checks against the deployed test stage (F4-6, backend R-2), not the dev server: the published images
 * behind the Ingress, with the backend validating real tokens of the test tenant. The stage admits only allow-listed
 * IPs, so this runs from the owner's workstation, never on GitHub runners. Every request of the browser and the API
 * context carries the access token of the test-only client `atlas-e2e-test` (client credentials; atlas-infra
 * `scripts/test-token.sh`), because the frontend's own sign-in arrives in Phase 9. That client is one owner for every
 * run and there is no demo data outside the local stage, so the specs create and delete their own data, one at a
 * time. Run with `npm run e2e:test-stage`.
 */
export default defineConfig({
  testDir: './e2e/test-stage',
  fullyParallel: false,
  workers: 1,
  forbidOnly: true,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: BASE_URL,
    extraHTTPHeaders: { Authorization: `Bearer ${TOKEN}` },
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } }],
});
