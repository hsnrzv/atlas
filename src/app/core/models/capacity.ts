import type { GoalId } from './goal';
import type { NodeId } from './goal-node';
import type { IsoDate, IsoInstant } from './planned-date';

/**
 * Time capacity (API-CONTRACT §9.9, backend Phase 6). All durations are whole minutes. The backend calculates the
 * weekly totals and conflicts; the frontend formats minutes as hours and shows the backend's explanation as is.
 */

export type Weekday =
  'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';

export const WEEKDAYS: readonly Weekday[] = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
];

export type AvailabilityMode = 'PER_WEEKDAY' | 'WEEKLY_TOTAL';

/** Availability from `effectiveFrom` until the next entry starts. */
export interface AvailabilityEntry {
  readonly effectiveFrom: IsoDate;
  readonly mode: AvailabilityMode;
  /** `WEEKLY_TOTAL` only (0 to 10080). */
  readonly totalMinutes: number | null;
  /** `PER_WEEKDAY` only: all seven days, 0 to 1440 each. */
  readonly weekdayMinutes: Readonly<Partial<Record<Weekday, number>>> | null;
}

/** `GET /capacity/availability`: one versioned aggregate (`version` 0 before the first write). */
export interface CapacityAvailability {
  readonly version: number;
  readonly entries: readonly AvailabilityEntry[];
}

export type CommitmentRecurrence = 'WEEKLY' | 'ONE_TIME';

/** Fixed time that is not for Destinations (work, care, commuting). */
export interface CapacityCommitment {
  readonly id: string;
  readonly version: number;
  readonly title: string;
  readonly recurrence: CommitmentRecurrence;
  /** The day of a `WEEKLY` commitment; `null` spreads it over the week. */
  readonly dayOfWeek: Weekday | null;
  readonly minutes: number;
  readonly effectiveFrom: IsoDate;
  readonly effectiveTo: IsoDate | null;
  readonly notes: string | null;
  readonly createdAt: IsoInstant;
  readonly updatedAt: IsoInstant;
}

export interface CapacityCommitmentDraft {
  readonly title: string;
  readonly recurrence: CommitmentRecurrence;
  readonly dayOfWeek: Weekday | null;
  readonly minutes: number;
  readonly effectiveFrom: IsoDate;
  readonly effectiveTo: IsoDate | null;
  readonly notes: string | null;
}

/** Planned weekly time for a Destination, or for one of its Waypoints or Steps. */
export interface TimePlanEntry {
  readonly nodeId: NodeId | null;
  readonly minutesPerWeek: number;
  readonly periodFrom: IsoDate;
  readonly periodTo: IsoDate | null;
  readonly notes: string | null;
}

/** `GET /capacity/plans/{goalId}` (`version` 0 and no entries before the first write). */
export interface CapacityTimePlan {
  readonly goalId: GoalId;
  readonly version: number;
  readonly entries: readonly TimePlanEntry[];
}

export type CapacityConflictType =
  'NO_AVAILABILITY' | 'COMMITMENTS_EXCEED_AVAILABILITY' | 'OVER_CAPACITY';

/** An explanatory warning; it never blocks a plan. */
export interface CapacityConflict {
  readonly type: CapacityConflictType;
  readonly minutes: number;
  readonly message: string;
}

/** `GET /capacity/summary?weekOf=`: one week, calculated by the backend. */
export interface CapacitySummary {
  readonly weekStart: IsoDate;
  readonly weekEnd: IsoDate;
  /** `null` without availability for the week. */
  readonly availableMinutes: number | null;
  readonly availability: {
    readonly effectiveFrom: IsoDate;
    readonly mode: AvailabilityMode;
  } | null;
  readonly committedMinutes: number;
  readonly freeMinutes: number | null;
  readonly plannedMinutes: number;
  readonly commitments: readonly {
    readonly commitmentId: string;
    readonly title: string;
    readonly minutes: number;
  }[];
  readonly plans: readonly {
    readonly goalId: GoalId;
    readonly goalTitle: string;
    readonly nodeId: NodeId | null;
    readonly nodeTitle: string | null;
    readonly minutesPerWeek: number;
  }[];
  /** Destinations with an expected weekly effort but no time plan. */
  readonly unplannedEstimates: readonly {
    readonly goalId: GoalId;
    readonly goalTitle: string;
    readonly expectedWeeklyEffortMinutes: number;
  }[];
  readonly conflicts: readonly CapacityConflict[];
}

/** Dashboard `timeCapacity` (BE-6.21): the summary of the current week without its item lists. */
export interface DashboardTimeCapacity {
  readonly weekStart: IsoDate;
  readonly weekEnd: IsoDate;
  readonly availableMinutes: number | null;
  readonly committedMinutes: number;
  readonly plannedMinutes: number;
  readonly freeMinutes: number | null;
  readonly unplannedEstimateMinutes: number;
  readonly conflicts: readonly CapacityConflict[];
}
