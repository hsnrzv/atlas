import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { AtlasDataError, VERSION_CONFLICT_MESSAGE } from '../../../core/data-access/data-error';
import { CapacityRepository, GoalRepository } from '../../../core/data-access/ports';
import { AVAILABILITY, capacityStub, COMMITMENT, goalsStub, PLAN } from '../testing/time-fixtures';
import { TimeStore } from './time.store';

describe('TimeStore', () => {
  function setup() {
    const capacity = capacityStub();
    TestBed.configureTestingModule({
      providers: [
        TimeStore,
        { provide: CapacityRepository, useValue: capacity },
        { provide: GoalRepository, useValue: goalsStub() },
      ],
    });
    const store = TestBed.inject(TimeStore);
    TestBed.tick();
    return { store, capacity };
  }

  it('loads the week, the settings and the first Destination’s plan', () => {
    const { store, capacity } = setup();
    const summary = vi.spyOn(capacity, 'summary');

    expect(store.summary.state()).toBe('ready');
    expect(store.setup.value()?.commitments).toEqual([COMMITMENT]);
    expect(store.destinations().map((goal) => goal.id)).toEqual(['g-1']);
    expect(store.plan()?.plan).toEqual(PLAN);

    store.showWeek(1);
    TestBed.tick();
    expect(summary).toHaveBeenLastCalledWith('2026-12-28');
    store.showWeek(0);
    TestBed.tick();
    expect(summary).toHaveBeenLastCalledWith(null);
  });

  it('saves the changed availability list with the version read and reloads the summary', async () => {
    const { store, capacity } = setup();
    const save = vi.spyOn(capacity, 'saveAvailability');
    const summary = vi.spyOn(capacity, 'summary');

    const failure = await store.saveAvailability((entries) => [...entries.slice(1)], AVAILABILITY);
    TestBed.tick();

    expect(failure).toBeNull();
    expect(save).toHaveBeenCalledWith([], 3);
    expect(summary).toHaveBeenCalled();
  });

  it('reloads after a version conflict and saves again with the reloaded version', async () => {
    const { store, capacity } = setup();
    const conflict = new AtlasDataError('Changed', 'conflict', { code: 'VERSION_CONFLICT' });
    const save = vi
      .spyOn(capacity, 'updateCommitment')
      .mockReturnValueOnce(throwError(() => conflict));
    vi.spyOn(capacity, 'commitments').mockReturnValue(of([{ ...COMMITMENT, version: 5 }]));
    const draft = { ...COMMITMENT, title: 'Office' };

    expect(await store.updateCommitment(COMMITMENT, draft)).toEqual({
      message: VERSION_CONFLICT_MESSAGE,
      fieldErrors: {},
    });
    TestBed.tick();
    expect(await store.updateCommitment(COMMITMENT, draft)).toBeNull();
    expect(save).toHaveBeenLastCalledWith({ id: 'c-1', version: 5 }, draft);
  });

  it('returns other failures with their field errors', async () => {
    const { store, capacity } = setup();
    vi.spyOn(capacity, 'deleteCommitment').mockReturnValue(
      throwError(() => new AtlasDataError('Not found', 'not-found')),
    );

    expect(await store.deleteCommitment(COMMITMENT)).toEqual({
      message: 'Not found',
      fieldErrors: {},
    });
  });
});
