import { of } from 'rxjs';
import type { CapacityRepository } from '../../../core/data-access/ports';
import type {
  CapacityAvailability,
  CapacityCommitment,
  CapacitySummary,
  CapacityTimePlan,
} from '../../../core/models/capacity';
import type { GoalSummary } from '../../../core/models/goal';
import type { GoalNode } from '../../../core/models/goal-node';

/** Spec-only capacity data. There is no in-memory capacity fake, so specs stub the ports with these. */

export const SUMMARY: CapacitySummary = {
  weekStart: '2026-12-21',
  weekEnd: '2026-12-27',
  availableMinutes: 1200,
  availability: { effectiveFrom: '2026-12-01', mode: 'WEEKLY_TOTAL' },
  committedMinutes: 600,
  freeMinutes: -30,
  plannedMinutes: 630,
  commitments: [{ commitmentId: 'c-1', title: 'Work', minutes: 600 }],
  plans: [
    {
      goalId: 'g-1',
      goalTitle: 'Run a marathon',
      nodeId: 'n-1',
      nodeTitle: 'Base training',
      minutesPerWeek: 630,
    },
  ],
  unplannedEstimates: [
    { goalId: 'g-2', goalTitle: 'Learn Spanish', expectedWeeklyEffortMinutes: 90 },
  ],
  conflicts: [{ type: 'OVER_CAPACITY', minutes: 30, message: 'Planned time exceeds free time.' }],
};

export const AVAILABILITY: CapacityAvailability = {
  version: 3,
  entries: [
    { effectiveFrom: '2026-12-01', mode: 'WEEKLY_TOTAL', totalMinutes: 1200, weekdayMinutes: null },
  ],
};

export const COMMITMENT: CapacityCommitment = {
  id: 'c-1',
  version: 2,
  title: 'Work',
  recurrence: 'WEEKLY',
  dayOfWeek: null,
  minutes: 600,
  effectiveFrom: '2026-01-01',
  effectiveTo: null,
  notes: null,
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
};

export const GOALS = [
  { id: 'g-1', title: 'Run a marathon', status: 'ACTIVE' },
  { id: 'g-3', title: 'Old plan', status: 'ARCHIVED' },
] as unknown as readonly GoalSummary[];

export const NODES = [
  { id: 'n-1', goalId: 'g-1', nodeType: 'MILESTONE', title: 'Base training' },
] as unknown as readonly GoalNode[];

export const PLAN: CapacityTimePlan = {
  goalId: 'g-1',
  version: 1,
  entries: [
    { nodeId: 'n-1', minutesPerWeek: 630, periodFrom: '2026-12-01', periodTo: null, notes: null },
  ],
};

/** `CapacityRepository` answering with the fixtures; spy on or replace single methods per spec. */
export function capacityStub(): Pick<CapacityRepository, keyof CapacityRepository> {
  return {
    summary: () => of(SUMMARY),
    availability: () => of(AVAILABILITY),
    saveAvailability: () => of(AVAILABILITY),
    commitments: () => of([COMMITMENT]),
    createCommitment: () => of(COMMITMENT),
    updateCommitment: () => of(COMMITMENT),
    deleteCommitment: () => of(undefined),
    plan: () => of(PLAN),
    savePlan: () => of(PLAN),
  };
}

/** The `GoalRepository` reads the Time page uses. */
export function goalsStub() {
  return {
    list: () => of(GOALS),
    tree: (goalId: string) => of({ goalId, nodes: NODES }),
  };
}
