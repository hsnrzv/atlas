import type { Observable } from 'rxjs';
import type {
  FinancialBaseline,
  FinancialBaselineDraft,
  GoalImpact,
  GoalImpactDraft,
  GoalImpactPatch,
  GoalImpactQuery,
  Projection,
  ProjectionQuery,
  ProjectionSnapshot,
  ProjectionSnapshotDraft,
  Scenario,
  ScenarioDraft,
} from '../../models/finance';

/** A resource and the version its `If-Match` must carry. */
export interface Versioned {
  readonly id: string;
  readonly version: number;
}

/**
 * Port for `/api/v1/finance` (API-CONTRACT §9.8). The backend validates and calculates every figure; this port only
 * moves the owner's entries and the backend's results.
 */
export abstract class FinanceRepository {
  abstract baseline(): Observable<FinancialBaseline>;
  /** Replaces the whole baseline; `version` is the one read (`0` before the first write). */
  abstract saveBaseline(
    draft: FinancialBaselineDraft,
    version: number,
  ): Observable<FinancialBaseline>;

  abstract impacts(query?: GoalImpactQuery): Observable<readonly GoalImpact[]>;
  abstract createImpact(draft: GoalImpactDraft): Observable<GoalImpact>;
  abstract updateImpact(impact: Versioned, patch: GoalImpactPatch): Observable<GoalImpact>;
  abstract deleteImpact(impact: Versioned): Observable<void>;
  /** Creates the matching baseline item, or links `baselineItemId`, and marks the impact `REALIZED`. */
  abstract realizeImpact(impact: Versioned, baselineItemId?: string | null): Observable<GoalImpact>;

  abstract scenarios(): Observable<readonly Scenario[]>;
  abstract createScenario(draft: ScenarioDraft): Observable<Scenario>;
  abstract replaceScenario(scenario: Versioned, draft: ScenarioDraft): Observable<Scenario>;
  abstract deleteScenario(scenario: Versioned): Observable<void>;

  abstract projection(query?: ProjectionQuery): Observable<Projection>;
  /** Stored snapshots without their projection, newest first. */
  abstract snapshots(scenarioId?: string | null): Observable<readonly ProjectionSnapshot[]>;
  abstract snapshot(id: string): Observable<ProjectionSnapshot>;
  abstract createSnapshot(draft: ProjectionSnapshotDraft): Observable<ProjectionSnapshot>;
  abstract deleteSnapshot(id: string): Observable<void>;
}
