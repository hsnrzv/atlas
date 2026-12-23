import { randomUUID } from 'node:crypto';
import { expect, test, type APIRequestContext, type Locator } from '@playwright/test';

/**
 * The deployed test stage end to end (playwright.test-stage.config.ts): token validation by the backend, the API
 * through the Ingress, and the published frontend rendering data it loaded from that API. The token's owner is
 * shared by every run, so each test creates its own Destination and deletes it again; titles carry {@link PREFIX}
 * so leftovers of an aborted run are removed before the next one. Money and Time (Gate 6) change the owner's
 * baseline and availability, which exist once per owner: the baseline items carry {@link PREFIX} as well and use
 * {@link CURRENCY}, which nothing else of the owner uses, and the availability is restored after the test.
 */
const API = '/api/v1';
const PREFIX = 'e2e test stage';
/** The owner's figures are per currency and never added across currencies, so this run's are its alone. */
const CURRENCY = 'NOK';
/** Open-ended from these dates (the latter a Monday), so the figures apply in whichever month and week the suite runs. */
const MONEY_SINCE = '2026-01-01';
const TIME_SINCE = '2026-01-05';

interface Goal {
  readonly id: string;
  readonly title: string;
  readonly version: number;
}

interface Money {
  readonly amount: string;
  readonly currency: string;
}

interface MoneySnapshotCurrency {
  readonly currency: string;
  readonly income: Money;
  readonly expenses: Money;
  readonly net: Money;
  readonly planned: { readonly goalCosts: Money };
}

interface Availability {
  readonly version: number;
  readonly entries: readonly Record<string, unknown>[];
}

interface CapacitySummary {
  readonly availableMinutes: number | null;
  readonly plans: readonly { goalId: string; nodeId: string | null; minutesPerWeek: number }[];
  readonly conflicts: readonly { type: string; message: string }[];
}

async function json<T>(response: ReturnType<APIRequestContext['get']>): Promise<T> {
  const answer = await response;
  expect(answer.ok(), `${answer.url()} answered ${answer.status()}`).toBe(true);
  return (await answer.json()) as T;
}

async function createGoal(
  request: APIRequestContext,
  status: 'DRAFT' | 'ACTIVE' = 'DRAFT',
): Promise<Goal> {
  return json<Goal>(
    request.post(`${API}/goals`, {
      data: { title: `${PREFIX} ${randomUUID()}`, primaryAreaKey: 'CAREER', status },
      headers: { 'Idempotency-Key': randomUUID() },
    }),
  );
}

async function deleteGoal(request: APIRequestContext, id: string): Promise<void> {
  const goal = await json<Goal>(request.get(`${API}/goals/${id}`));
  const response = await request.delete(`${API}/goals/${id}`, {
    headers: { 'If-Match': `"${goal.version}"` },
  });
  expect(response.ok(), `Deleting ${id} answered ${response.status()}`).toBe(true);
}

const money = (amount: string) => ({ amount, currency: CURRENCY });

/** An amount as the app shows it (`formatMoney` in the browser's en-US locale). */
const shown = (amount: string) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: CURRENCY }).format(Number(amount));

/** The value of a `<dt>`/`<dd>` figure in the My Atlas tiles and the week summary. */
const figure = (figures: Locator, label: string) =>
  figures.getByText(label, { exact: true }).locator('xpath=following-sibling::dd');

const BASELINE_LISTS = ['incomeSources', 'expenses', 'savingPositions'] as const;
type BaselineList = (typeof BASELINE_LISTS)[number];
type BaselineItem = { readonly id?: string; readonly name?: string | null } & Record<
  string,
  unknown
>;
type Baseline = { readonly version: number } & Record<BaselineList, BaselineItem[]>;

/**
 * Replaces the owner's baseline; items sent with their `id` are kept as they are. `originImpactId` is read-only:
 * the backend keeps it by `id`, and the request does not accept it.
 */
async function putBaseline(
  request: APIRequestContext,
  version: number,
  lists: Record<BaselineList, readonly BaselineItem[]>,
): Promise<Baseline> {
  const data = Object.fromEntries(
    BASELINE_LISTS.map((list) => [
      list,
      lists[list].map((item) => {
        const input = { ...item };
        delete input['originImpactId'];
        return input;
      }),
    ]),
  );
  return json<Baseline>(
    request.put(`${API}/finance/baseline`, { data, headers: { 'If-Match': `"${version}"` } }),
  );
}

/** Removes this suite's baseline items and leaves the owner's other items untouched. */
async function removeOwnBaselineItems(request: APIRequestContext): Promise<void> {
  const baseline = await json<Baseline>(request.get(`${API}/finance/baseline`));
  const own = ({ name }: BaselineItem) => name?.startsWith(PREFIX) ?? false;
  if (BASELINE_LISTS.some((list) => baseline[list].some(own))) {
    const others = (list: BaselineList) => baseline[list].filter((item) => !own(item));
    await putBaseline(request, baseline.version, {
      incomeSources: others('incomeSources'),
      expenses: others('expenses'),
      savingPositions: others('savingPositions'),
    });
  }
}

test.beforeAll(async ({ request }) => {
  const leftovers = await json<{ content: Goal[] }>(
    request.get(`${API}/goals`, { params: { q: PREFIX, size: 100 } }),
  );
  for (const goal of leftovers.content.filter(({ title }) => title.startsWith(PREFIX))) {
    await deleteGoal(request, goal.id);
  }
  await removeOwnBaselineItems(request);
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

test('Money shows the baseline and a Destination impact from the backend', async ({
  page,
  request,
}) => {
  // My Atlas shows its overview, and with it the Money and Time tiles, only with an active Destination.
  const goal = await createGoal(request, 'ACTIVE');
  try {
    const baseline = await json<Baseline>(request.get(`${API}/finance/baseline`));
    const common = { frequency: 'MONTHLY', effectiveFrom: MONEY_SINCE } as const;
    await putBaseline(request, baseline.version, {
      ...baseline,
      incomeSources: [
        ...baseline.incomeSources,
        {
          ...common,
          name: `${PREFIX} salary`,
          kind: 'EMPLOYMENT',
          basis: 'NET',
          money: money('4000.00'),
        },
      ],
      expenses: [
        ...baseline.expenses,
        { ...common, name: `${PREFIX} rent`, category: 'RENT', money: money('1500.00') },
      ],
    });
    const impact = await json<{ id: string }>(
      request.post(`${API}/finance/goal-impacts`, {
        headers: { 'Idempotency-Key': randomUUID() },
        data: {
          goalId: goal.id,
          title: 'Course fees',
          category: 'EXPENSE',
          accountCategory: 'EDUCATION',
          state: 'PLANNED',
          money: money('250.00'),
          frequency: 'MONTHLY',
          effectiveFrom: { date: MONEY_SINCE, precision: 'MONTH' },
          notes: 'The published monthly fee.',
        },
      }),
    );

    // The backend's figures: a planned impact stays out of the net, and the actual baseline is unchanged by it.
    const dashboard = await json<{
      moneySnapshot: { currencies: MoneySnapshotCurrency[] } | null;
    }>(request.get(`${API}/dashboard`));
    const month = dashboard.moneySnapshot?.currencies.find(({ currency }) => currency === CURRENCY);
    expect(month, `${CURRENCY} in the money snapshot`).toBeDefined();
    expect(Number(month?.income.amount)).toBe(4000);
    expect(Number(month?.expenses.amount)).toBe(1500);
    expect(Number(month?.net.amount)).toBe(2500);
    expect(Number(month?.planned.goalCosts.amount)).toBe(250);
    const connections = await json<unknown[]>(request.get(`${API}/connections`));
    expect(connections).toContainEqual(
      expect.objectContaining({
        goalId: goal.id,
        areaKey: 'FINANCE',
        kind: 'POSSIBLE_IMPACT',
        verified: false,
        impact: expect.objectContaining({ impactId: impact.id, state: 'PLANNED' }),
      }),
    );

    await page.goto('/atlas');
    const main = page.getByRole('main');
    const tile = main.getByRole('article', { name: /^Money/ });
    const figures = tile.locator(`dl[aria-label="${CURRENCY}"]`);
    await expect(figure(figures, 'Income')).toHaveText(shown('4000'));
    await expect(figure(figures, 'Expenses')).toHaveText(shown('1500'));
    await expect(figure(figures, 'Net')).toHaveText(shown('2500'));
    await expect(tile).toContainText(
      `Planned for Destinations, not in the net: costs ${shown('250')}.`,
    );

    await page.goto('/money');
    await expect(main.getByRole('heading', { level: 1 })).toHaveText('Money');
    const items = main.getByRole('region', { name: 'Baseline' }).getByRole('listitem');
    await expect(items.filter({ hasText: `${PREFIX} salary` })).toContainText(shown('4000'));
    await expect(items.filter({ hasText: `${PREFIX} rent` })).toContainText(shown('1500'));
    const impacts = main.getByRole('region', { name: 'Destination impacts' });
    await expect(impacts.getByRole('link', { name: goal.title })).toBeVisible();
    await expect(impacts.getByRole('listitem').filter({ hasText: 'Course fees' })).toContainText(
      shown('250'),
    );
    await expect(impacts.getByRole('button', { name: 'Mark Course fees as real' })).toBeVisible();

    await page.goto('/connections');
    await main.getByRole('button', { name: 'List' }).click();
    const relationship = main
      .getByRole('listitem')
      .filter({ has: page.getByRole('heading', { level: 2, name: `${goal.title} → Finance` }) });
    await expect(relationship).toContainText('Possible impact');
    await relationship.getByRole('button', { name: 'Read Finance relationship' }).click();
    const panel = main.getByRole('complementary');
    await expect(panel).toContainText('Selected relationship · Finance');
    await expect(panel).toContainText('Course fees');
    await expect(panel).toContainText(shown('250'));
  } finally {
    await removeOwnBaselineItems(request);
    await deleteGoal(request, goal.id);
  }
});

test('Time shows availability, a time plan and its conflict from the backend', async ({
  page,
  request,
}) => {
  // Only active Destinations count towards the week's planned time (and show the My Atlas tiles).
  const goal = await createGoal(request, 'ACTIVE');
  const original = await json<Availability>(request.get(`${API}/capacity/availability`));
  try {
    await json(
      request.put(`${API}/capacity/availability`, {
        data: { entries: [{ effectiveFrom: TIME_SINCE, mode: 'WEEKLY_TOTAL', totalMinutes: 600 }] },
        headers: { 'If-Match': `"${original.version}"` },
      }),
    );
    const plan = await json<{ version: number }>(request.get(`${API}/capacity/plans/${goal.id}`));
    await json(
      request.put(`${API}/capacity/plans/${goal.id}`, {
        data: { entries: [{ minutesPerWeek: 720, periodFrom: TIME_SINCE }] },
        headers: { 'If-Match': `"${plan.version}"` },
      }),
    );

    // 12 h planned against 10 h available: the backend explains the conflict and reschedules nothing.
    const summary = await json<CapacitySummary>(request.get(`${API}/capacity/summary`));
    expect(summary.availableMinutes).toBe(600);
    expect(summary.plans).toContainEqual(
      expect.objectContaining({ goalId: goal.id, nodeId: null, minutesPerWeek: 720 }),
    );
    const conflict = summary.conflicts.find(({ type }) => type === 'OVER_CAPACITY');
    expect(conflict, 'an OVER_CAPACITY conflict').toBeDefined();
    const warning = `Over capacity. ${conflict?.message}`;

    await page.goto('/time');
    const main = page.getByRole('main');
    await expect(main.getByRole('heading', { level: 1 })).toHaveText('Time');
    const week = main.getByRole('region', { name: 'Week summary' });
    await expect(figure(week, 'Available')).toHaveText('10 h');
    await expect(week.getByRole('listitem').filter({ hasText: goal.title })).toContainText('12 h');
    await expect(week.getByRole('list', { name: 'Warnings' })).toContainText(warning);

    await page.goto('/atlas');
    const tile = main.getByRole('article', { name: /^Time/ });
    await expect(figure(tile, 'Available')).toHaveText('10 h');
    await expect(tile).toContainText(warning);
  } finally {
    await deleteGoal(request, goal.id);
    const current = await json<Availability>(request.get(`${API}/capacity/availability`));
    await json(
      request.put(`${API}/capacity/availability`, {
        data: { entries: original.entries },
        headers: { 'If-Match': `"${current.version}"` },
      }),
    );
  }
});
