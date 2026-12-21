import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import type { GoalImpactDraft } from '../../models/finance';
import { HttpCapacityRepository, HttpFinanceRepository } from './http-finance.repositories';
import { provideAtlasHttp } from './provide-atlas-http';

const IMPACT: GoalImpactDraft = {
  goalId: 'g1',
  title: 'Tuition fees',
  category: 'EXPENSE',
  money: { amount: '1500.00', currency: 'EUR' },
  frequency: 'QUARTERLY',
  effectiveFrom: { date: '2027-10-01', precision: 'MONTH' },
};

describe('HTTP finance and capacity adapters', () => {
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideAtlasHttp(), provideHttpClientTesting()] });
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  it('replaces the baseline with If-Match, "0" before the first write', () => {
    const finance = TestBed.inject(HttpFinanceRepository);
    void firstValueFrom(finance.baseline());
    backend.expectOne('/api/v1/finance/baseline');

    const draft = { incomeSources: [], expenses: [], savingPositions: [] };
    void firstValueFrom(finance.saveBaseline(draft, 0));
    const put = backend.expectOne('/api/v1/finance/baseline').request;
    expect(put.method).toBe('PUT');
    expect(put.headers.get('If-Match')).toBe('"0"');
    expect(put.body).toEqual(draft);
  });

  it('creates impacts idempotently and changes them with their version', () => {
    const finance = TestBed.inject(HttpFinanceRepository);
    void firstValueFrom(finance.impacts({ goalId: 'g1', state: ['PLANNED', 'COMMITTED'] }));
    const list = backend.expectOne((r) => r.url === '/api/v1/finance/goal-impacts').request;
    expect(list.params.get('goalId')).toBe('g1');
    expect(list.params.getAll('state')).toEqual(['PLANNED', 'COMMITTED']);

    void firstValueFrom(finance.createImpact(IMPACT));
    const create = backend.expectOne('/api/v1/finance/goal-impacts').request;
    expect(create.method).toBe('POST');
    expect(create.headers.get('Idempotency-Key')).toMatch(/^[0-9a-f-]{36}$/);
    expect(create.body).toEqual(IMPACT);

    void firstValueFrom(finance.updateImpact({ id: 'i1', version: 2 }, { notes: null }));
    const patch = backend.expectOne('/api/v1/finance/goal-impacts/i1').request;
    expect(patch.method).toBe('PATCH');
    expect(patch.headers.get('If-Match')).toBe('"2"');
    expect(patch.body).toEqual({ notes: null });

    void firstValueFrom(finance.realizeImpact({ id: 'i1', version: 3 }));
    const realize = backend.expectOne('/api/v1/finance/goal-impacts/i1/realize').request;
    expect(realize.headers.get('If-Match')).toBe('"3"');
    expect(realize.headers.has('Idempotency-Key')).toBe(true);
    expect(realize.body).toEqual({ baselineItemId: null });

    void firstValueFrom(finance.deleteImpact({ id: 'i1', version: 4 }));
    const remove = backend.expectOne('/api/v1/finance/goal-impacts/i1').request;
    expect(remove.method).toBe('DELETE');
    expect(remove.headers.get('If-Match')).toBe('"4"');
  });

  it('asks for a projection and stores snapshots', () => {
    const finance = TestBed.inject(HttpFinanceRepository);
    void firstValueFrom(finance.projection({ scenarioId: 's1', from: '2027-01', months: 24 }));
    const projection = backend.expectOne((r) => r.url === '/api/v1/finance/projections').request;
    expect(projection.params.toString()).toBe('scenarioId=s1&from=2027-01&months=24');

    void firstValueFrom(finance.projection());
    expect(
      backend.expectOne((r) => r.url === '/api/v1/finance/projections').request.params.keys(),
    ).toEqual([]);

    void firstValueFrom(finance.createSnapshot({ label: 'Before the move' }));
    expect(backend.expectOne('/api/v1/finance/projection-snapshots').request.body).toEqual({
      label: 'Before the move',
    });
    void firstValueFrom(finance.deleteSnapshot('p1'));
    expect(
      backend.expectOne('/api/v1/finance/projection-snapshots/p1').request.headers.has('If-Match'),
    ).toBe(false);
  });

  it('replaces scenarios with their version', () => {
    const finance = TestBed.inject(HttpFinanceRepository);
    const draft = { name: 'Move abroad', assumptionNotes: null, impactIds: ['i1'] };
    void firstValueFrom(finance.replaceScenario({ id: 's1', version: 1 }, draft));
    const put = backend.expectOne('/api/v1/finance/scenarios/s1').request;
    expect(put.method).toBe('PUT');
    expect(put.headers.get('If-Match')).toBe('"1"');
    expect(put.body).toEqual(draft);
  });

  it('reads the capacity summary of a week and replaces availability and plans', () => {
    const capacity = TestBed.inject(HttpCapacityRepository);
    void firstValueFrom(capacity.summary('2027-01-04'));
    expect(
      backend.expectOne((r) => r.url === '/api/v1/capacity/summary').request.params.get('weekOf'),
    ).toBe('2027-01-04');

    const entry = {
      effectiveFrom: '2027-01-04',
      mode: 'WEEKLY_TOTAL' as const,
      totalMinutes: 600,
      weekdayMinutes: null,
    };
    void firstValueFrom(capacity.saveAvailability([entry], 0));
    const availability = backend.expectOne('/api/v1/capacity/availability').request;
    expect(availability.headers.get('If-Match')).toBe('"0"');
    expect(availability.body).toEqual({ entries: [entry] });

    void firstValueFrom(capacity.savePlan('g1', [], 2));
    const plan = backend.expectOne('/api/v1/capacity/plans/g1').request;
    expect(plan.headers.get('If-Match')).toBe('"2"');
    expect(plan.body).toEqual({ entries: [] });
  });

  it('patches and deletes commitments with their version', () => {
    const capacity = TestBed.inject(HttpCapacityRepository);
    const draft = {
      title: 'Work',
      recurrence: 'WEEKLY' as const,
      dayOfWeek: null,
      minutes: 2400,
      effectiveFrom: '2027-01-04',
      effectiveTo: null,
      notes: null,
    };
    void firstValueFrom(capacity.updateCommitment({ id: 'c1', version: 5 }, draft));
    const patch = backend.expectOne('/api/v1/capacity/commitments/c1').request;
    expect(patch.method).toBe('PATCH');
    expect(patch.headers.get('If-Match')).toBe('"5"');
    void firstValueFrom(capacity.deleteCommitment({ id: 'c1', version: 6 }));
    expect(
      backend.expectOne('/api/v1/capacity/commitments/c1').request.headers.get('If-Match'),
    ).toBe('"6"');
  });
});
