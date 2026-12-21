import type { ImpactCategory, ImpactFrequency, ImpactState } from './finance';
import type { GoalId } from './goal';
import type { IkigaiAreaKey } from './life-dimension';
import type { Money } from './money';
import type { PlannedDate } from './planned-date';

/**
 * Read model `GET /api/v1/connections` (API-CONTRACT §9.7b, FQ-15, Figma page 09). The backend decides; the
 * frontend only renders.
 *
 * - `ASSOCIATION`: the Destination is assigned to the dimension (`primary` for `primaryAreaKey`).
 * - `POSSIBLE_IMPACT` (BE-6.21): a goal impact of the Destination on Finance; `verified` once the impact is
 *   `COMMITTED` or `REALIZED`.
 */
export type ConnectionKind = 'ASSOCIATION' | 'POSSIBLE_IMPACT';

export interface GoalConnection {
  readonly id: string;
  readonly goalId: GoalId;
  readonly goalTitle: string;
  readonly areaKey: IkigaiAreaKey;
  readonly kind: ConnectionKind;
  readonly primary: boolean;
  readonly verified: boolean;
  /** Details of a possible impact; `null` for associations. */
  readonly impact: ConnectionImpact | null;
}

/** The goal impact behind a `POSSIBLE_IMPACT` (`/finance/goal-impacts/{impactId}`). */
export interface ConnectionImpact {
  readonly impactId: string;
  readonly goalId: GoalId;
  readonly title: string;
  readonly category: ImpactCategory;
  readonly state: ImpactState;
  /** The amount the owner entered; never invented (frontend.md §6.4). */
  readonly money: Money;
  readonly frequency: ImpactFrequency;
  readonly effectiveFrom: PlannedDate;
  readonly effectiveTo?: PlannedDate | null;
  /** The owner's assumptions. */
  readonly notes?: string | null;
}
