import { randomUUID } from 'node:crypto';
import { expect, test, type APIRequestContext } from '@playwright/test';

/**
 * The deployed test stage end to end (playwright.test-stage.config.ts): token validation by the backend, the API
 * through the Ingress, and the published frontend rendering data it loaded from that API. The token's owner is
 * shared by every run, so each test creates its own Destination and deletes it again; titles carry {@link PREFIX}
 * so leftovers of an aborted run are removed before the next one.
 */
const API = '/api/v1';
const PREFIX = 'e2e test stage';

interface Goal {
  readonly id: string;
  readonly title: string;
  readonly version: number;
}

async function json<T>(response: ReturnType<APIRequestContext['get']>): Promise<T> {
  const answer = await response;
  expect(answer.ok(), `${answer.url()} answered ${answer.status()}`).toBe(true);
  return (await answer.json()) as T;
}

async function deleteGoal(request: APIRequestContext, id: string): Promise<void> {
  const goal = await json<Goal>(request.get(`${API}/goals/${id}`));
  const response = await request.delete(`${API}/goals/${id}`, {
    headers: { 'If-Match': `"${goal.version}"` },
  });
  expect(response.ok(), `Deleting ${id} answered ${response.status()}`).toBe(true);
}

test.beforeAll(async ({ request }) => {
  const leftovers = await json<{ content: Goal[] }>(
    request.get(`${API}/goals`, { params: { q: PREFIX, size: 100 } }),
  );
  for (const goal of leftovers.content.filter(({ title }) => title.startsWith(PREFIX))) {
    await deleteGoal(request, goal.id);
  }
  // A first visit opens the onboarding wizard; the shared e2e owner skips it once.
  await json(request.post(`${API}/onboarding/complete`));
});

test('the backend accepts the e2e token through the Ingress', async ({ request }) => {
  const profile = await request.get(`${API}/profile`);
  expect(profile.status()).toBe(200);
  expect(profile.headers()['content-type']).toContain('application/json');
});

test('a request without a token is rejected', async ({ baseURL }) => {
  // Node's fetch, not playwright.request.newContext(): contexts created in a test inherit the config's
  // extraHTTPHeaders and would send the token.
  const response = await fetch(new URL(`${API}/profile`, baseURL));
  expect(response.status).toBe(401);
  expect(response.headers.get('content-type')).toContain('application/problem+json');
});

test('a Destination created through the API opens in the app', async ({ page, request }) => {
  const title = `${PREFIX} ${randomUUID()}`;
  const goal = await json<Goal>(
    request.post(`${API}/goals`, {
      data: { title, primaryAreaKey: 'CAREER' },
      headers: { 'Idempotency-Key': randomUUID() },
    }),
  );
  try {
    await page.goto(`/destinations/${goal.id}`);
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveText(title);
  } finally {
    await deleteGoal(request, goal.id);
  }
  const answer = await request.get(`${API}/goals/${goal.id}`);
  expect(answer.status()).toBe(404);
});

test('Connections shows a Destination’s Life Dimension from the backend', async ({
  page,
  request,
}) => {
  const title = `${PREFIX} ${randomUUID()}`;
  const goal = await json<Goal>(
    request.post(`${API}/goals`, {
      data: { title, primaryAreaKey: 'CAREER' },
      headers: { 'Idempotency-Key': randomUUID() },
    }),
  );
  try {
    const connections = await json<{ goalId: string; areaKey: string; kind: string }[]>(
      request.get(`${API}/connections`),
    );
    expect(connections).toContainEqual(
      expect.objectContaining({ goalId: goal.id, areaKey: 'CAREER', kind: 'ASSOCIATION' }),
    );

    await page.goto('/connections');
    const main = page.getByRole('main');
    await expect(main.getByRole('heading', { level: 1 })).toHaveText('Connections');
    await main.getByRole('button', { name: 'List' }).click();
    await expect(main.getByRole('heading', { level: 2, name: `${title} → Career` })).toBeVisible();
  } finally {
    await deleteGoal(request, goal.id);
  }
});
