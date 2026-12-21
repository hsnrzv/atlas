import type { DashboardTimeCapacity } from '../../../core/models/capacity';
import type { Dashboard, DashboardGoal } from '../../../core/models/dashboard';
import type { MoneySnapshot } from '../../../core/models/finance';

/** Small dashboard for feature specs. Feature code must not import the in-memory fakes (eslint), so specs build their own. */
export function testGoal(overrides: Partial<DashboardGoal> = {}): DashboardGoal {
  return {
    id: 'g1',
    title: 'Run a marathon',
    primaryAreaKey: 'HEALTH',
    progress: {
      percent: '30.0',
      policy: 'DERIVED',
      countedWeight: '3',
      totalWeight: '10',
      excludedNodes: [{ nodeId: 'n9', title: 'Optional race' }],
    },
    nextNode: {
      id: 'n1',
      title: 'Finish a half marathon',
      nodeType: 'MILESTONE',
      status: 'IN_PROGRESS',
      availability: { state: 'AVAILABLE' },
      dueDate: { date: '2027-03-01', precision: 'MONTH' },
      progress: { percent: '50.0', countedWeight: '1', totalWeight: '2' },
    },
    targetDate: { date: '2028-01-01', precision: 'YEAR' },
    reward: null,
    achievedWaypoints: 1,
    keyDates: [
      { nodeId: 'n2', title: 'Register for the race', date: null },
      { nodeId: 'n3', title: 'Race day', date: { date: '2028-01-01', precision: 'YEAR' } },
    ],
    ...overrides,
  };
}

export function testDashboard(overrides: Partial<Dashboard> = {}): Dashboard {
  return {
    today: '2026-11-12',
    focus: null,
    lifeBalance: [
      { areaKey: 'HEALTH', label: 'Health', activeGoals: 1, progress: { percent: '30.0' } },
      { areaKey: 'FINANCE', label: 'Finance', activeGoals: 0, progress: null },
    ],
    activeGoals: [testGoal()],
    upcomingDeadlines: [
      {
        goalId: 'g1',
        nodeId: 'n1',
        title: 'Finish a half marathon',
        dueDate: { date: '2027-03-01', precision: 'MONTH' },
      },
    ],
    moneySnapshot: null,
    timeCapacity: null,
    recentAchievements: [
      {
        goalId: 'g1',
        nodeId: 's1',
        title: 'Buy running shoes',
        completedAt: '2026-11-10T08:00:00Z',
        nodeType: 'TASK',
      },
      {
        goalId: 'g1',
        nodeId: 'w1',
        title: 'Run 10 km',
        completedAt: '2026-11-01T08:00:00Z',
        nodeType: 'MILESTONE',
      },
    ],
    inProgress: [{ goalId: 'g1', nodeId: 's2', title: 'Weekly long run', nodeType: 'TASK' }],
    summary: { activeGoals: 1, achievedWaypoints: 1 },
    ...overrides,
  };
}

export function emptyDashboard(): Dashboard {
  return testDashboard({
    activeGoals: [],
    upcomingDeadlines: [],
    recentAchievements: [],
    inProgress: [],
    lifeBalance: [],
    summary: { activeGoals: 0, achievedWaypoints: 0 },
  });
}

const eur = (amount: string) => ({ amount, currency: 'EUR' });

/** Dashboard `moneySnapshot` for November 2026: one currency, a committed and a planned Destination cost. */
export function testMoneySnapshot(): MoneySnapshot {
  return {
    month: '2026-11',
    baselineVersion: 3,
    currencies: [
      {
        currency: 'EUR',
        income: eur('3200.00'),
        expenses: eur('2100.00'),
        savings: eur('400.00'),
        goalIncome: eur('0.00'),
        goalCosts: eur('1500.00'),
        net: eur('-400.00'),
        netAfterSavings: eur('-800.00'),
        planned: { goalIncome: eur('0.00'), goalCosts: eur('250.00'), savings: eur('0.00') },
      },
    ],
  };
}

/** Dashboard `timeCapacity` for the week of 16 November 2026, over capacity. */
export function testTimeCapacity(): DashboardTimeCapacity {
  return {
    weekStart: '2026-11-16',
    weekEnd: '2026-11-22',
    availableMinutes: 600,
    committedMinutes: 240,
    plannedMinutes: 450,
    freeMinutes: -90,
    unplannedEstimateMinutes: 120,
    conflicts: [
      {
        type: 'OVER_CAPACITY',
        minutes: 90,
        message: 'Commitments and time plans exceed the available time by 90 minutes.',
      },
    ],
  };
}
