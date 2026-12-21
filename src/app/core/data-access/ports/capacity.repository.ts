import type { Observable } from 'rxjs';
import type {
  AvailabilityEntry,
  CapacityAvailability,
  CapacityCommitment,
  CapacityCommitmentDraft,
  CapacitySummary,
  CapacityTimePlan,
  TimePlanEntry,
} from '../../models/capacity';
import type { GoalId } from '../../models/goal';
import type { IsoDate } from '../../models/planned-date';
import type { Versioned } from './finance.repository';

/** Port for `/api/v1/capacity` (API-CONTRACT §9.9). Totals and conflicts come from the backend. */
export abstract class CapacityRepository {
  /** The week starting `weekOf`; the backend's current ISO week without it. */
  abstract summary(weekOf?: IsoDate | null): Observable<CapacitySummary>;

  abstract availability(): Observable<CapacityAvailability>;
  /** Replaces every entry; `version` is the one read (`0` before the first write). */
  abstract saveAvailability(
    entries: readonly AvailabilityEntry[],
    version: number,
  ): Observable<CapacityAvailability>;

  abstract commitments(): Observable<readonly CapacityCommitment[]>;
  abstract createCommitment(draft: CapacityCommitmentDraft): Observable<CapacityCommitment>;
  abstract updateCommitment(
    commitment: Versioned,
    draft: CapacityCommitmentDraft,
  ): Observable<CapacityCommitment>;
  abstract deleteCommitment(commitment: Versioned): Observable<void>;

  abstract plan(goalId: GoalId): Observable<CapacityTimePlan>;
  abstract savePlan(
    goalId: GoalId,
    entries: readonly TimePlanEntry[],
    version: number,
  ): Observable<CapacityTimePlan>;
}
