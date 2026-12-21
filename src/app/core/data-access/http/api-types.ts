import type { OnboardingAreas } from '../../models/onboarding';
import type { components, operations } from './api-schema.generated';

/**
 * Wire types of the Atlas API, generated from the backend's OpenAPI snapshot (F3-5, PLAN-FRONTEND D3: types only).
 * `api/openapi.json` is the committed copy of atlas-microservices `docs/api/openapi.json`; `npm run api:sync` copies a
 * new snapshot and regenerates `api-schema.generated.ts`, and CI fails when either drifts (frontend.md §6.6).
 *
 * The HTTP adapters type every request body, query and response with these types and hand the responses on as the
 * domain models in `core/models`. A contract change the models cannot absorb therefore fails the build here, in
 * `http/`; nothing outside `http/` imports the wire types. There is no exception: every response must match the
 * models as generated.
 */
type Schemas = components['schemas'];

/** A response body of the Atlas API by its schema name, e.g. `ApiResponse<'Goal'>`. */
export type ApiResponse<Name extends keyof Schemas> = Schemas[Name];

/** The query parameters of an operation by its `operationId`, e.g. `ApiQuery<'listGoals'>`. */
export type ApiQuery<Operation extends keyof operations> = NonNullable<
  operations[Operation]['parameters']['query']
>;

/** The pagination block of a paged collection (API-CONTRACT §6). */
export type PageMetadata = Schemas['PageMetadata'];

/**
 * `POST /goals` and `PATCH /goals/{goalId}` from the Destination form (API-CONTRACT §9.5): the fields both accept.
 * `status` is left out when the goal is in a state `PATCH` cannot set (`COMPLETED`, `ARCHIVED`). The reward is a
 * separate resource.
 */
export type GoalWriteRequest = Schemas['GoalCreateRequest'] & Schemas['GoalPatch'];

/** `PATCH /goals/{goalId}` from the Connections "connect" flow. */
export type GoalAreasRequest = Required<Pick<Schemas['GoalPatch'], 'secondaryAreas'>>;

/** `PUT /goals/{goalId}/reward`. */
export type RewardRequest = Schemas['RewardRequest'];

/** `POST /goals/{goalId}/nodes`. */
export type NodeCreateRequest = Schemas['NodeCreateRequest'];

/** `PATCH /goals/{goalId}/nodes/{nodeId}`. */
export type NodePatchRequest = Schemas['NodePatch'];

/** `POST /goals/{goalId}/dependencies`. */
export type DependencyRequest = Schemas['DependencyRequest'];

/** `POST /goals/{goalId}/notes`. */
export type NoteCreateRequest = Schemas['NoteCreateRequest'];

/** `PATCH /goals/{goalId}/notes/{noteId}`. */
export type NotePatchRequest = Schemas['NotePatch'];

/**
 * `PUT /onboarding/steps/{stepKey}` (API-CONTRACT §9.3, FQ-17): the step outcome plus its payload. The snapshot types
 * the payload as any JSON (`JsonNode`); the `areas` step sends the selected area keys and the `financial-baseline`
 * step the whole baseline (`FinancialBaselineRequest`, BE-6.00).
 */
export type OnboardingStepRequest = Schemas['OnboardingStepRequest'] & {
  readonly payload: OnboardingAreas | FinancialBaselineRequest | null;
};

/** `PUT /finance/baseline`. */
export type FinancialBaselineRequest = Schemas['FinancialBaselineRequest'];

/** `POST /finance/goal-impacts`. */
export type GoalImpactCreateRequest = Schemas['GoalImpactCreateRequest'];

/**
 * `PATCH /finance/goal-impacts/{impactId}` (JSON merge patch). The snapshot leaves out `null`, which clears an optional
 * field (API-CONTRACT §3).
 */
export type GoalImpactPatchRequest = {
  readonly [K in keyof Schemas['GoalImpactPatch']]?: Schemas['GoalImpactPatch'][K] | null;
};

/** `POST /finance/goal-impacts/{impactId}/realize`. */
export type RealizeImpactRequest = Schemas['RealizeImpactRequest'];

/** `POST /finance/scenarios` and `PUT /finance/scenarios/{scenarioId}`. */
export type ScenarioRequest = Schemas['ScenarioRequest'];

/** `POST /finance/projection-snapshots`. */
export type ProjectionSnapshotRequest = Schemas['ProjectionSnapshotRequest'];

/** `PUT /capacity/availability`. */
export type CapacityAvailabilityRequest = Schemas['CapacityAvailabilityRequest'];

/** `POST /capacity/commitments`. */
export type CapacityCommitmentCreateRequest = Schemas['CapacityCommitmentCreateRequest'];

/** `PATCH /capacity/commitments/{commitmentId}` (JSON merge patch). */
export type CapacityCommitmentPatchRequest = Schemas['CapacityCommitmentPatch'];

/** `PUT /capacity/plans/{goalId}`. */
export type CapacityTimePlanRequest = Schemas['CapacityTimePlanRequest'];
