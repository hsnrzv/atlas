import { readFileSync } from 'node:fs';
import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { SIGNED_IN } from './auth-state';

export { expect };

/** No cookies: a visitor who never signed in. */
export const ANONYMOUS = { cookies: [], origins: [] };

interface StageFixtures {
  /**
   * API calls as the signed-in e2e user: the session cookie from `sign-in.setup.ts`, and its XSRF token as the
   * `X-XSRF-TOKEN` header that every write needs (atlas-microservices bff-session.md §2.5). Worker-scoped, so
   * `beforeAll` can use it.
   */
  api: APIRequestContext;
}

export const test = base.extend<object, StageFixtures>({
  api: [
    async ({ playwright }, use, workerInfo) => {
      const state = JSON.parse(readFileSync(SIGNED_IN, 'utf8')) as {
        cookies: { name: string; value: string }[];
      };
      const xsrf = state.cookies.find(({ name }) => name === 'XSRF-TOKEN')?.value;
      if (!xsrf) {
        throw new Error(`${SIGNED_IN} has no XSRF-TOKEN cookie; sign-in.setup.ts did not finish.`);
      }
      const api = await playwright.request.newContext({
        baseURL: workerInfo.project.use.baseURL,
        storageState: SIGNED_IN,
        extraHTTPHeaders: { 'X-XSRF-TOKEN': xsrf },
      });
      await use(api);
      await api.dispose();
    },
    { scope: 'worker' },
  ],
});
