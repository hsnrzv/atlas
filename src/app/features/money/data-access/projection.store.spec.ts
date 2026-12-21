import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FinanceRepository, GoalRepository } from '../../../core/data-access/ports';
import {
  testGoals,
  testImpact,
  testProjection,
  testScenario,
  testSnapshot,
} from '../testing/money.fixture';
import { ProjectionStore } from './projection.store';

describe('ProjectionStore', () => {
  async function setup() {
    const finance = {
      projection: vi.fn(() => of(testProjection())),
      scenarios: vi.fn(() => of([testScenario()])),
      snapshots: vi.fn(() => of([testSnapshot()])),
      impacts: vi.fn(() => of([testImpact()])),
      snapshot: vi.fn(() => of(testSnapshot({ projection: testProjection({ months: 1 }) }))),
      createSnapshot: vi.fn(() => of(testSnapshot())),
      deleteSnapshot: vi.fn(() => of(undefined)),
      deleteScenario: vi.fn(() => of(undefined)),
    };
    TestBed.configureTestingModule({
      providers: [
        ProjectionStore,
        { provide: FinanceRepository, useValue: finance },
        { provide: GoalRepository, useValue: { list: () => of(testGoals()) } },
      ],
    });
    const store = TestBed.inject(ProjectionStore);
    const settle = async () => {
      TestBed.tick();
      await new Promise((resolve) => setTimeout(resolve));
      TestBed.tick();
    };
    store.enter();
    await settle();
    return { store, finance, settle };
  }

  it('loads the projection with the scenarios, saved projections and impacts', async () => {
    const { store, finance } = await setup();
    expect(store.state()).toBe('ready');
    expect(finance.projection).toHaveBeenCalledWith({ scenarioId: null, from: null, months: 12 });
    expect(store.value()?.scenarios).toEqual([testScenario()]);
  });

  it('reloads for a new query and saves the projection shown', async () => {
    const { store, finance, settle } = await setup();
    store.setQuery({ scenarioId: 'scn-1', months: 24 });
    await settle();
    expect(finance.projection).toHaveBeenLastCalledWith({
      scenarioId: 'scn-1',
      from: null,
      months: 24,
    });
    expect(await store.saveSnapshot('Before the move')).toBeNull();
    expect(finance.createSnapshot).toHaveBeenCalledWith({
      scenarioId: 'scn-1',
      from: null,
      months: 24,
      label: 'Before the move',
    });
  });

  it('opens a saved projection until the query changes or it is deleted', async () => {
    const { store, settle } = await setup();
    expect(await store.openSnapshot(testSnapshot())).toBeNull();
    expect(store.viewing()?.projection?.months).toBe(1);
    store.setQuery({ months: 6 });
    expect(store.viewing()).toBeNull();
    await store.openSnapshot(testSnapshot());
    await store.deleteSnapshot(testSnapshot());
    await settle();
    expect(store.viewing()).toBeNull();
  });

  it('falls back to the baseline when the shown scenario is deleted', async () => {
    const { store } = await setup();
    store.setQuery({ scenarioId: 'scn-1' });
    expect(await store.deleteScenario(testScenario())).toBeNull();
    expect(store.query().scenarioId).toBeNull();
  });
});
