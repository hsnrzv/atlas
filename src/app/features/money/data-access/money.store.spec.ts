import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { AtlasDataError } from '../../../core/data-access/data-error';
import { FinanceRepository, GoalRepository } from '../../../core/data-access/ports';
import { testBaseline, testGoals, testImpact } from '../testing/money.fixture';
import { MoneyStore } from './money.store';

async function setup(finance: Partial<Record<'saveBaseline', () => unknown>> = {}) {
  const repository = {
    baseline: vi.fn(() => of(testBaseline())),
    impacts: vi.fn(() => of([testImpact()])),
    saveBaseline: vi.fn(() => of(testBaseline({ version: 4 }))),
    realizeImpact: vi.fn(() => of(testImpact({ state: 'REALIZED' }))),
  };
  Object.assign(repository, finance);
  TestBed.configureTestingModule({
    providers: [
      MoneyStore,
      { provide: FinanceRepository, useValue: repository },
      { provide: GoalRepository, useValue: { list: () => of(testGoals()) } },
    ],
  });
  const store = TestBed.inject(MoneyStore);
  const settle = async () => {
    TestBed.tick();
    await new Promise((resolve) => setTimeout(resolve));
    TestBed.tick();
  };
  store.enter();
  await settle();
  return { store, repository, settle };
}

describe('MoneyStore', () => {
  it('loads the baseline, the impacts and the Destinations', async () => {
    const { store } = await setup();
    expect(store.state()).toBe('ready');
    expect(store.value()?.impacts).toHaveLength(1);
    expect(store.value()?.goals).toHaveLength(2);
  });

  it('sends the whole baseline with one item added and the version read', async () => {
    const { store, repository, settle } = await setup();
    const failure = await store.saveItem('expense', {
      id: null,
      category: 'GROCERIES',
      money: { amount: '300', currency: 'EUR' },
      frequency: 'MONTHLY',
      effectiveFrom: '2026-12-01',
    });
    await settle();
    expect(failure).toBeNull();
    const [draft, version] = repository.saveBaseline.mock.calls[0] as unknown as [
      { expenses: { id?: string | null }[]; incomeSources: unknown[] },
      number,
    ];
    expect(version).toBe(3);
    expect(draft.expenses.map((item) => item.id)).toEqual(['exp-1', null]);
    expect(draft.incomeSources).toHaveLength(1);
    expect(repository.baseline).toHaveBeenCalledTimes(2);
  });

  it('returns the field errors of the saved item only', async () => {
    const error = new AtlasDataError('Check the highlighted fields.', 'validation', {
      fieldErrors: { 'expenses[1].money.amount': 'must be positive', 'expenses[0].name': 'x' },
    });
    const { store } = await setup({ saveBaseline: vi.fn(() => throwError(() => error)) });
    const failure = await store.saveItem('expense', {
      category: 'GROCERIES',
      money: { amount: '0', currency: 'EUR' },
      frequency: 'MONTHLY',
      effectiveFrom: '2026-12-01',
    });
    expect(failure).toEqual({
      message: 'Check the highlighted fields.',
      fieldErrors: { 'money.amount': 'must be positive' },
    });
  });

  it('reloads after a version conflict', async () => {
    const conflict = new AtlasDataError('Changed elsewhere.', 'conflict', {
      code: 'VERSION_CONFLICT',
    });
    const { store, repository, settle } = await setup({
      saveBaseline: vi.fn(() => throwError(() => conflict)),
    });
    expect(await store.removeItem('income', 'inc-1')).toBe('Changed elsewhere.');
    await settle();
    expect(repository.baseline).toHaveBeenCalledTimes(2);
  });

  it('realises an impact with its version', async () => {
    const { store, repository } = await setup();
    const impact = testImpact();
    expect(await store.realizeImpact(impact)).toBeNull();
    expect(repository.realizeImpact).toHaveBeenCalledWith(impact);
  });
});
