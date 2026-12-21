import type { FinancialBaseline, GoalImpact } from '../../../core/models/finance';
import type { GoalSummary } from '../../../core/models/goal';

export function testBaseline(overrides: Partial<FinancialBaseline> = {}): FinancialBaseline {
  return {
    version: 3,
    updatedAt: '2026-11-01T09:00:00Z',
    incomeSources: [
      {
        id: 'inc-1',
        name: 'Salary',
        kind: 'EMPLOYMENT',
        basis: 'NET',
        money: { amount: '3200.00', currency: 'EUR' },
        frequency: 'MONTHLY',
        effectiveFrom: '2026-01-01',
        effectiveTo: null,
        notes: null,
        originImpactId: null,
      },
    ],
    expenses: [
      {
        id: 'exp-1',
        name: null,
        category: 'RENT',
        money: { amount: '1100.00', currency: 'EUR' },
        frequency: 'MONTHLY',
        effectiveFrom: '2026-01-01',
        originImpactId: 'imp-old',
      },
    ],
    savingPositions: [
      {
        id: 'sav-1',
        name: 'Emergency fund',
        category: 'EMERGENCY_RESERVE',
        kind: 'BALANCE',
        money: { amount: '5000.00', currency: 'EUR' },
        valuationDate: '2026-11-01',
      },
    ],
    ...overrides,
  };
}

export function testImpact(overrides: Partial<GoalImpact> = {}): GoalImpact {
  return {
    id: 'imp-1',
    version: 2,
    goalId: 'goal-1',
    nodeId: null,
    title: 'Course fees',
    category: 'EXPENSE',
    state: 'PLANNED',
    money: { amount: '250.00', currency: 'EUR' },
    confidence: null,
    frequency: 'MONTHLY',
    schedule: [],
    effectiveFrom: { date: '2027-01-01', precision: 'MONTH' },
    effectiveTo: { date: '2027-12-01', precision: 'MONTH' },
    notes: 'Part-time tuition',
    accountCategory: 'EDUCATION',
    realizedAt: null,
    baselineItem: null,
    createdAt: '2026-11-01T09:00:00Z',
    updatedAt: '2026-11-01T09:00:00Z',
    ...overrides,
  };
}

export function testGoals(): GoalSummary[] {
  return [
    { id: 'goal-1', title: 'Earn a master’s degree', status: 'ACTIVE' },
    { id: 'goal-2', title: 'Run a marathon', status: 'ACTIVE' },
  ] as GoalSummary[];
}
