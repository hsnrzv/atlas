import { inject, Injectable } from '@angular/core';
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
import type { GoalId } from '../../models/goal';
import type { IsoDate } from '../../models/planned-date';
import { CapacityRepository } from '../ports/capacity.repository';
import { FinanceRepository, type Versioned } from '../ports/finance.repository';
import type {
  ApiQuery,
  ApiResponse,
  CapacityAvailabilityRequest,
  CapacityCommitmentCreateRequest,
  CapacityCommitmentPatchRequest,
  CapacityTimePlanRequest,
  FinancialBaselineRequest,
  GoalImpactCreateRequest,
  GoalImpactPatchRequest,
  ProjectionSnapshotRequest,
  RealizeImpactRequest,
  ScenarioRequest,
} from './api-types';
import { AtlasApi } from './atlas-api';

const FINANCE = 'finance';
const IMPACTS = [FINANCE, 'goal-impacts'] as const;
const SCENARIOS = [FINANCE, 'scenarios'] as const;
const SNAPSHOTS = [FINANCE, 'projection-snapshots'] as const;

/** `/api/v1/finance` (API-CONTRACT §9.8, backend BE-6.01…BE-6.07). */
@Injectable({ providedIn: 'root' })
export class HttpFinanceRepository extends FinanceRepository {
  private readonly api = inject(AtlasApi);

  baseline(): Observable<FinancialBaseline> {
    return this.api.get<ApiResponse<'FinancialBaseline'>>([FINANCE, 'baseline']);
  }

  saveBaseline(draft: FinancialBaselineDraft, version: number): Observable<FinancialBaseline> {
    const body: FinancialBaselineRequest = draft;
    return this.api.put<ApiResponse<'FinancialBaseline'>>([FINANCE, 'baseline'], body, {
      version,
    });
  }

  impacts(query: GoalImpactQuery = {}): Observable<readonly GoalImpact[]> {
    const params: ApiQuery<'listGoalImpacts'> = { ...query };
    return this.api.getAll<ApiResponse<'GoalImpact'>>([...IMPACTS], params);
  }

  createImpact(draft: GoalImpactDraft): Observable<GoalImpact> {
    const body: GoalImpactCreateRequest = draft;
    return this.api.post<ApiResponse<'GoalImpact'>>([...IMPACTS], body, { idempotent: true });
  }

  updateImpact({ id, version }: Versioned, patch: GoalImpactPatch): Observable<GoalImpact> {
    const body: GoalImpactPatchRequest = patch;
    return this.api.patch<ApiResponse<'GoalImpact'>>([...IMPACTS, id], body, { version });
  }

  deleteImpact({ id, version }: Versioned): Observable<void> {
    return this.api.delete([...IMPACTS, id], { version });
  }

  realizeImpact(
    { id, version }: Versioned,
    baselineItemId?: string | null,
  ): Observable<GoalImpact> {
    const body: RealizeImpactRequest = { baselineItemId: baselineItemId ?? null };
    return this.api.post<ApiResponse<'GoalImpact'>>([...IMPACTS, id, 'realize'], body, {
      version,
      idempotent: true,
    });
  }

  scenarios(): Observable<readonly Scenario[]> {
    return this.api.getAll<ApiResponse<'Scenario'>>([...SCENARIOS]);
  }

  createScenario(draft: ScenarioDraft): Observable<Scenario> {
    const body: ScenarioRequest = draft;
    return this.api.post<ApiResponse<'Scenario'>>([...SCENARIOS], body);
  }

  replaceScenario({ id, version }: Versioned, draft: ScenarioDraft): Observable<Scenario> {
    const body: ScenarioRequest = draft;
    return this.api.put<ApiResponse<'Scenario'>>([...SCENARIOS, id], body, { version });
  }

  deleteScenario({ id, version }: Versioned): Observable<void> {
    return this.api.delete([...SCENARIOS, id], { version });
  }

  projection(query: ProjectionQuery = {}): Observable<Projection> {
    const params: ApiQuery<'getProjection'> = {
      scenarioId: query.scenarioId ?? undefined,
      from: query.from ?? undefined,
      months: query.months ?? undefined,
    };
    return this.api.get<ApiResponse<'Projection'>>([FINANCE, 'projections'], params);
  }

  snapshots(scenarioId?: string | null): Observable<readonly ProjectionSnapshot[]> {
    const params: ApiQuery<'listProjectionSnapshots'> = { scenarioId: scenarioId ?? undefined };
    return this.api.getAll<ApiResponse<'ProjectionSnapshot'>>([...SNAPSHOTS], params);
  }

  snapshot(id: string): Observable<ProjectionSnapshot> {
    return this.api.get<ApiResponse<'ProjectionSnapshot'>>([...SNAPSHOTS, id]);
  }

  createSnapshot(draft: ProjectionSnapshotDraft): Observable<ProjectionSnapshot> {
    const body: ProjectionSnapshotRequest = draft;
    return this.api.post<ApiResponse<'ProjectionSnapshot'>>([...SNAPSHOTS], body);
  }

  deleteSnapshot(id: string): Observable<void> {
    return this.api.delete([...SNAPSHOTS, id]);
  }
}

const CAPACITY = 'capacity';

/** `/api/v1/capacity` (API-CONTRACT §9.9, backend BE-6.10…BE-6.13). */
@Injectable({ providedIn: 'root' })
export class HttpCapacityRepository extends CapacityRepository {
  private readonly api = inject(AtlasApi);

  summary(weekOf?: IsoDate | null): Observable<CapacitySummary> {
    const params: ApiQuery<'getCapacitySummary'> = { weekOf: weekOf ?? undefined };
    return this.api.get<ApiResponse<'CapacitySummary'>>([CAPACITY, 'summary'], params);
  }

  availability(): Observable<CapacityAvailability> {
    return this.api.get<ApiResponse<'CapacityAvailability'>>([CAPACITY, 'availability']);
  }

  saveAvailability(
    entries: readonly AvailabilityEntry[],
    version: number,
  ): Observable<CapacityAvailability> {
    const body: CapacityAvailabilityRequest = { entries };
    return this.api.put<ApiResponse<'CapacityAvailability'>>([CAPACITY, 'availability'], body, {
      version,
    });
  }

  commitments(): Observable<readonly CapacityCommitment[]> {
    return this.api.getAll<ApiResponse<'CapacityCommitment'>>([CAPACITY, 'commitments']);
  }

  createCommitment(draft: CapacityCommitmentDraft): Observable<CapacityCommitment> {
    const body: CapacityCommitmentCreateRequest = draft;
    return this.api.post<ApiResponse<'CapacityCommitment'>>([CAPACITY, 'commitments'], body);
  }

  updateCommitment(
    { id, version }: Versioned,
    draft: CapacityCommitmentDraft,
  ): Observable<CapacityCommitment> {
    const body: CapacityCommitmentPatchRequest = draft;
    return this.api.patch<ApiResponse<'CapacityCommitment'>>([CAPACITY, 'commitments', id], body, {
      version,
    });
  }

  deleteCommitment({ id, version }: Versioned): Observable<void> {
    return this.api.delete([CAPACITY, 'commitments', id], { version });
  }

  plan(goalId: GoalId): Observable<CapacityTimePlan> {
    return this.api.get<ApiResponse<'CapacityTimePlan'>>([CAPACITY, 'plans', goalId]);
  }

  savePlan(
    goalId: GoalId,
    entries: readonly TimePlanEntry[],
    version: number,
  ): Observable<CapacityTimePlan> {
    const body: CapacityTimePlanRequest = { entries };
    return this.api.put<ApiResponse<'CapacityTimePlan'>>([CAPACITY, 'plans', goalId], body, {
      version,
    });
  }
}
