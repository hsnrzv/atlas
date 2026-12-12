import type { OnboardingAreas } from '../../models/onboarding';
import type { components, operations } from './api-schema.generated';

/**
 * Wire types of the Atlas API, generated from the backend's OpenAPI snapshot (F3-5, PLAN-FRONTEND D3: types only).
 * `api/openapi.json` is the committed copy of atlas-microservices `docs/api/openapi.json`; `npm run api:sync` copies a
 * new snapshot and regenerates `api-schema.generated.ts`, and CI fails when either drifts (frontend.md §6.6).
 *
 * The HTTP adapters type every request body, query and response with these types and hand the responses on as the
 * domain models in `core/models`. A contract change the models cannot absorb therefore fails the build here, in
 * `http/`; nothing outside `http/` imports the wire types.
 */
type Schemas = components['schemas'];

type AreaKeyField = 'primaryAreaKey' | 'areaKey';

/**
 * The one accepted gap between the contract and the domain models (API-CONTRACT §11.1): the backend accepts goals
 * without a Life Dimension, so a goal's `primaryAreaKey` and the `areaKey` of timeline and reward items may be `null`.
 * Atlas always sends one (the Destination form requires it) and the UI has no design for a Destination without a Life
 * Dimension, so the models keep the key non-null; the view models fall back when it is missing. Every other field
 * must match the models as generated.
 */
type WithAreaKey<T> = T extends readonly (infer Item)[]
  ? readonly WithAreaKey<Item>[]
  : T extends object
    ? { readonly [K in keyof T]: K extends AreaKeyField ? NonNullable<T[K]> : WithAreaKey<T[K]> }
    : T;

/** A response body of the Atlas API by its schema name, e.g. `ApiResponse<'Goal'>`. */
export type ApiResponse<Name extends keyof Schemas> = WithAreaKey<Schemas[Name]>;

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
 * the payload as any JSON (`JsonNode`); the `areas` step sends the selected area keys.
 */
export type OnboardingStepRequest = Schemas['OnboardingStepRequest'] & {
  readonly payload: OnboardingAreas | null;
};
