import type {
  FinancialBaseline,
  GoalImpact,
  Projection,
  ProjectionFigures,
  ProjectionSnapshot,
  Scenario,
} from '../../../core/models/finance';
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

const eur = (amount: string) => ({ amount, currency: 'EUR' });

function figures(income: string, goalCosts: string, net: string): ProjectionFigures {
  return {
    income: eur(income),
    expenses: eur('1100.00'),
    savings: eur('0.00'),
    goalIncome: eur('0.00'),
    goalCosts: eur(goalCosts),
    net: eur(net),
    netAfterSavings: eur(net),
  };
}

/** Two months of the test baseline plus the course fees, the second month short of money. */
export function testProjection(overrides: Partial<Projection> = {}): Projection {
  return {
    from: '2027-01',
    months: 2,
    scenario: null,
    baselineVersion: 3,
    calculationVersion: '1',
    assumptions: ['Amounts are not adjusted for inflation.'],
    currencies: [
      {
        currency: 'EUR',
        months: [
          { month: '2027-01', figures: figures('3200.00', '250.00', '1850.00') },
          { month: '2027-02', figures: figures('0.00', '250.00', '-1350.00') },
        ],
        totals: figures('3200.00', '500.00', '500.00'),
      },
    ],
    inputs: [
      {
        id: 'exp-1',
        type: 'EXPENSE',
        version: 1,
        name: null,
        category: 'RENT',
        money: eur('1100.00'),
        frequency: 'MONTHLY',
        line: 'EXPENSES',
        amounts: [],
      },
      {
        id: 'imp-1',
        type: 'GOAL_IMPACT',
        version: 2,
        name: 'Course fees',
        category: 'EXPENSE',
        money: eur('250.00'),
        goalId: 'goal-1',
        state: 'PLANNED',
        excludedReason: 'NOT_IN_SCENARIO',
        amounts: [],
      },
    ],
    ...overrides,
  };
}

export function testScenario(overrides: Partial<Scenario> = {}): Scenario {
  return {
    id: 'scn-1',
    version: 1,
    name: 'Study abroad',
    assumptionNotes: 'Scholarship covers rent',
    impactIds: ['imp-1'],
    createdAt: '2026-11-01T09:00:00Z',
    updatedAt: '2026-11-01T09:00:00Z',
    ...overrides,
  };
}

export function testSnapshot(overrides: Partial<ProjectionSnapshot> = {}): ProjectionSnapshot {
  return {
    id: 'snp-1',
    label: 'Before the move',
    scenarioId: 'scn-1',
    scenarioName: 'Study abroad',
    from: '2027-01',
    months: 2,
    calculationVersion: '1',
    generatedAt: '2026-11-02T10:30:00Z',
    ...overrides,
  };
}
