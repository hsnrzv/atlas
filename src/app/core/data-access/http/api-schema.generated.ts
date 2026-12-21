/**
 * GENERATED FILE - DO NOT EDIT.
 * Source: api/openapi.json, the snapshot of atlas-microservices docs/api/openapi.json. Regenerate with
 * `npm run api:sync` (new snapshot) or `npm run api:types` (same snapshot). Use it through ./api-types.ts.
 */
export interface paths {
  readonly '/api/v1/capacity/availability': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's weekly availability entries (version 0 and empty before the first write) */
    readonly get: operations['getCapacityAvailability'];
    /** Replace all availability entries (If-Match: "0" before the first write) */
    readonly put: operations['replaceCapacityAvailability'];
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/capacity/commitments': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's time commitments; sort by title, effectiveFrom (default) or createdAt */
    readonly get: operations['listCapacityCommitments'];
    readonly put?: never;
    /** Add a weekly or one-time time commitment */
    readonly post: operations['createCapacityCommitment'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/capacity/commitments/{commitmentId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A time commitment */
    readonly get: operations['getCapacityCommitment'];
    readonly put?: never;
    readonly post?: never;
    /** Delete a time commitment */
    readonly delete: operations['deleteCapacityCommitment'];
    readonly options?: never;
    readonly head?: never;
    /** Edit a time commitment (merge patch) */
    readonly patch: operations['patchCapacityCommitment'];
    readonly trace?: never;
  };
  readonly '/api/v1/capacity/plans/{goalId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The goal's time plan (version 0 and empty before the first write) */
    readonly get: operations['getCapacityPlan'];
    /** Replace all entries of the goal's time plan */
    readonly put: operations['replaceCapacityPlan'];
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/capacity/summary': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Available, committed, free and planned time of a week, with conflicts */
    readonly get: operations['getCapacitySummary'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/connections': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Relationships between the owner's goals and Life Dimensions, unpaginated (FQ-15) */
    readonly get: operations['getConnections'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/dashboard': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The dashboard view model, computed per request */
    readonly get: operations['getDashboard'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/finance/baseline': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The actual income, expenses and saving positions */
    readonly get: operations['getFinancialBaseline'];
    /**
     * Replace the actual baseline; items with an id are updated, items left out are removed
     * @description Requires If-Match with the baseline ETag ("0" before the first write).
     */
    readonly put: operations['replaceFinancialBaseline'];
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/finance/goal-impacts': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's goal impacts */
    readonly get: operations['listGoalImpacts'];
    readonly put?: never;
    /**
     * Add a planned financial impact to a goal
     * @description Requires an Idempotency-Key. Never changes the actual baseline.
     */
    readonly post: operations['createGoalImpact'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/finance/goal-impacts/{impactId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A goal impact */
    readonly get: operations['getGoalImpact'];
    readonly put?: never;
    readonly post?: never;
    /** Remove an impact; a realised impact's baseline item stays (only the link is cleared) */
    readonly delete: operations['deleteGoalImpact'];
    readonly options?: never;
    readonly head?: never;
    /** Partial update (merge patch) of a non-realised impact */
    readonly patch: operations['patchGoalImpact'];
    readonly trace?: never;
  };
  readonly '/api/v1/finance/goal-impacts/{impactId}/realize': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /**
     * Realise an impact into the actual baseline
     * @description Requires an Idempotency-Key and If-Match. Creates the matching baseline item (or links baselineItemId) with originImpactId, so the impact is never counted twice; one-time costs and liabilities have none. Changes the baseline's version.
     */
    readonly post: operations['realizeGoalImpact'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/finance/projection-snapshots': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Stored projections, newest first (without results) */
    readonly get: operations['listProjectionSnapshots'];
    readonly put?: never;
    /**
     * Calculate a projection and store it with its inputs and calculation version
     * @description The latest 12 snapshots per scenario (or without one) are kept; older ones are removed.
     */
    readonly post: operations['createProjectionSnapshot'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/finance/projection-snapshots/{snapshotId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A stored projection with its inputs */
    readonly get: operations['getProjectionSnapshot'];
    readonly put?: never;
    readonly post?: never;
    /** Delete a stored projection */
    readonly delete: operations['deleteProjectionSnapshot'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/finance/projections': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /**
     * Deterministic monthly cash-flow projection per currency
     * @description Baseline plus COMMITTED impacts, plus the scenario's selected impacts when scenarioId is given. Lists every input with its monthly amounts or exclusion reason, and the assumptions.
     */
    readonly get: operations['getProjection'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/finance/scenarios': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's projection scenarios (default sort: name) */
    readonly get: operations['listScenarios'];
    readonly put?: never;
    /** Create a named selection of goal impacts */
    readonly post: operations['createScenario'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/finance/scenarios/{scenarioId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A projection scenario */
    readonly get: operations['getScenario'];
    /** Replace name, assumption notes and selected impacts */
    readonly put: operations['replaceScenario'];
    readonly post?: never;
    /** Delete a scenario; its impacts stay */
    readonly delete: operations['deleteScenario'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's goals; archived goals only with status=ARCHIVED (FQ-8) */
    readonly get: operations['listGoals'];
    readonly put?: never;
    /** Create a goal (only the title and the primary Life Dimension are required) */
    readonly post: operations['createGoal'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A goal with its progress summary */
    readonly get: operations['getGoal'];
    readonly put?: never;
    readonly post?: never;
    /** Permanently delete a goal with its nodes, notes and rewards */
    readonly delete: operations['deleteGoal'];
    readonly options?: never;
    readonly head?: never;
    /** Partial update (merge patch); status DRAFT, ACTIVE or PAUSED */
    readonly patch: operations['patchGoal'];
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/archive': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Archive a goal (history preserved; idempotent) */
    readonly post: operations['archiveGoal'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/dependencies': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The goal's node dependencies (unpaginated) */
    readonly get: operations['listGoalDependencies'];
    readonly put?: never;
    /** Make a node wait for another of the same goal (200 if it exists already) */
    readonly post: operations['addGoalDependency'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/dependencies/{dependencyId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    readonly post?: never;
    /** Remove a dependency */
    readonly delete: operations['removeGoalDependency'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/history': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The goal's change log, newest first */
    readonly get: operations['getGoalHistory'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/links': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Links from and to the goal (unpaginated) */
    readonly get: operations['listGoalLinks'];
    readonly put?: never;
    /** Link the goal to another goal (200 if the link exists already; DEPENDS_ON without cycles) */
    readonly post: operations['createGoalLink'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/links/{linkId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    readonly post?: never;
    /** Remove a link */
    readonly delete: operations['deleteGoalLink'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/nodes': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Add a node (top level without parentId) */
    readonly post: operations['createGoalNode'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/nodes/{nodeId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A node */
    readonly get: operations['getGoalNode'];
    readonly put?: never;
    readonly post?: never;
    /** Delete a node; with descendants only with cascade=true (else 409 NODE_HAS_CHILDREN) */
    readonly delete: operations['deleteGoalNode'];
    readonly options?: never;
    readonly head?: never;
    /** Partial update (merge patch), status change or move */
    readonly patch: operations['patchGoalNode'];
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/nodes/{nodeId}/complete': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Complete a node (409 NODE_LOCKED while locked); earns its reward */
    readonly post: operations['completeGoalNode'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/nodes/{nodeId}/lock-override': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Override the node's lock with a reason (audited) */
    readonly post: operations['overrideGoalNodeLock'];
    /** Revoke the override of the node's lock */
    readonly delete: operations['revokeGoalNodeLockOverride'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/nodes/{nodeId}/reopen': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Reopen a completed node; an earned reward returns to PLANNED (FQ-10) */
    readonly post: operations['reopenGoalNode'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/nodes/{nodeId}/reward': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    /** Set the node's reward (If-Match: the node's ETag) */
    readonly put: operations['putGoalNodeReward'];
    readonly post?: never;
    /** Remove the node's reward */
    readonly delete: operations['deleteGoalNodeReward'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/nodes/{nodeId}/reward/redeem': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Mark the earned node reward as redeemed */
    readonly post: operations['redeemGoalNodeReward'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/nodes/{nodeId}/tree': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Focus view: the node, its breadcrumbs and children */
    readonly get: operations['getGoalNodeFocus'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/nodes/{nodeId}/unlock-condition': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    /** ALL (default) or ANY prerequisites */
    readonly patch: operations['setGoalNodeUnlockCondition'];
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/notes': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The goal's notes, newest first; nodeId filters to one node */
    readonly get: operations['listGoalNotes'];
    readonly put?: never;
    /** Add a note to the goal or one of its nodes */
    readonly post: operations['createGoalNote'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/notes/{noteId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A note */
    readonly get: operations['getGoalNote'];
    readonly put?: never;
    readonly post?: never;
    /** Delete a note */
    readonly delete: operations['deleteGoalNote'];
    readonly options?: never;
    readonly head?: never;
    /** Edit a note (merge patch) */
    readonly patch: operations['patchGoalNote'];
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/progress': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** How the goal's progress is calculated */
    readonly get: operations['getGoalProgress'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/restore': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Restore an archived goal to its previous status */
    readonly post: operations['restoreGoal'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/reward': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    /** Set the goal's reward (If-Match: the goal's ETag) */
    readonly put: operations['putGoalReward'];
    readonly post?: never;
    /** Remove the goal's reward */
    readonly delete: operations['deleteGoalReward'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/reward/redeem': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Mark the earned goal reward as redeemed */
    readonly post: operations['redeemGoalReward'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/goals/{goalId}/tree': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The whole goal tree, depth first */
    readonly get: operations['getGoalTree'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/ikigai/areas': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The seven Life Dimensions with the owner's settings */
    readonly get: operations['listIkigaiAreas'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/ikigai/areas/{areaKey}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    /** Rename, recolour, reorder, hide or focus a Life Dimension */
    readonly patch: operations['patchIkigaiArea'];
    readonly trace?: never;
  };
  readonly '/api/v1/onboarding': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's onboarding state */
    readonly get: operations['getOnboarding'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/onboarding/complete': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Mark the wizard complete (open steps count as skipped) */
    readonly post: operations['completeOnboarding'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/onboarding/reopen': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /** Reopen the wizard from Settings */
    readonly post: operations['reopenOnboarding'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/onboarding/steps/{stepKey}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    /** Save one wizard step and apply its payload */
    readonly put: operations['saveOnboardingStep'];
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/profile': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's profile, preferences and personal context */
    readonly get: operations['getProfile'];
    /** Replace the profile */
    readonly put: operations['replaceProfile'];
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/rewards': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's rewards and achieved Waypoints (FQ-16) */
    readonly get: operations['getRewardOverview'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/timeline': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Goals and nodes with their planned dates; from/to filter dated items only (FQ-14) */
    readonly get: operations['getTimeline'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
}
export type webhooks = Record<string, never>;
export interface components {
  schemas: {
    readonly AchievedWaypoint: {
      /** @enum {string} */
      readonly areaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      /** Format: date-time */
      readonly completedAt: string | null;
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly nodeId: string;
      readonly progress: components['schemas']['Progress'] | null;
      readonly title: string;
    };
    readonly BaselineItemRef: {
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly type: 'INCOME_SOURCE' | 'EXPENSE' | 'SAVING_POSITION';
    };
    readonly CapacityAvailability: {
      readonly entries: readonly components['schemas']['CapacityAvailabilityEntry'][];
      /** Format: int64 */
      readonly version: number;
    };
    readonly CapacityAvailabilityEntry: {
      /** Format: date */
      readonly effectiveFrom: string;
      /** @enum {string} */
      readonly mode: 'PER_WEEKDAY' | 'WEEKLY_TOTAL';
      /**
       * Format: int32
       * @description Minutes per week; WEEKLY_TOTAL only
       */
      readonly totalMinutes: number | null;
      /** @description Minutes per weekday MONDAY…SUNDAY; PER_WEEKDAY only */
      readonly weekdayMinutes: {
        readonly [key: string]: number;
      } | null;
    };
    readonly CapacityAvailabilityEntryRequest: {
      /**
       * Format: date
       * @example 2026-11-02
       */
      readonly effectiveFrom: string;
      /** @enum {string} */
      readonly mode: 'PER_WEEKDAY' | 'WEEKLY_TOTAL';
      /**
       * Format: int32
       * @description Minutes per week; WEEKLY_TOTAL only
       */
      readonly totalMinutes?: number | null;
      /** @description Minutes (0–1440) for each of the seven days MONDAY…SUNDAY; PER_WEEKDAY only */
      readonly weekdayMinutes?: {
        readonly [key: string]: number;
      } | null;
    };
    readonly CapacityAvailabilityRequest: {
      readonly entries: readonly components['schemas']['CapacityAvailabilityEntryRequest'][];
    };
    readonly CapacityCommitment: {
      /** Format: date-time */
      readonly createdAt: string;
      /** @enum {string|null} */
      readonly dayOfWeek:
        'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY' | null;
      /** Format: date */
      readonly effectiveFrom: string;
      /** Format: date */
      readonly effectiveTo: string | null;
      /** Format: uuid */
      readonly id: string;
      /** Format: int32 */
      readonly minutes: number;
      readonly notes: string | null;
      /** @enum {string} */
      readonly recurrence: 'WEEKLY' | 'ONE_TIME';
      readonly title: string;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly CapacityCommitmentCreateRequest: {
      /**
       * @description WEEKLY only: the weekday it takes place on
       * @enum {string|null}
       */
      readonly dayOfWeek?:
        'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY' | null;
      /**
       * Format: date
       * @description First day (WEEKLY) or the date (ONE_TIME)
       */
      readonly effectiveFrom: string;
      /**
       * Format: date
       * @description WEEKLY only: last day, open-ended if null
       */
      readonly effectiveTo?: string | null;
      /**
       * Format: int32
       * @description Minutes per week; at most 1440 with dayOfWeek or for ONE_TIME
       */
      readonly minutes: number;
      readonly notes?: string | null;
      /** @enum {string} */
      readonly recurrence: 'WEEKLY' | 'ONE_TIME';
      readonly title: string;
    };
    readonly CapacityCommitmentPatch: {
      /** @enum {string|null} */
      readonly dayOfWeek?:
        'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY' | null;
      /** Format: date */
      readonly effectiveFrom?: string;
      /** Format: date */
      readonly effectiveTo?: string | null;
      /** Format: int32 */
      readonly minutes?: number;
      readonly notes?: string | null;
      /** @enum {string} */
      readonly recurrence?: 'WEEKLY' | 'ONE_TIME';
      readonly title?: string;
    };
    readonly CapacitySummary: {
      readonly availability: components['schemas']['CapacitySummaryAvailability'] | null;
      /** Format: int32 */
      readonly availableMinutes: number | null;
      readonly commitments: readonly components['schemas']['CapacitySummaryCommitment'][];
      /** Format: int32 */
      readonly committedMinutes: number;
      readonly conflicts: readonly components['schemas']['CapacitySummaryConflict'][];
      /**
       * Format: int32
       * @description availableMinutes − committedMinutes; may be negative
       */
      readonly freeMinutes: number | null;
      /** Format: int32 */
      readonly plannedMinutes: number;
      readonly plans: readonly components['schemas']['CapacitySummaryPlan'][];
      readonly unplannedEstimates: readonly components['schemas']['CapacitySummaryUnplannedEstimate'][];
      /** Format: date */
      readonly weekEnd: string;
      /** Format: date */
      readonly weekStart: string;
    };
    readonly CapacitySummaryAvailability: {
      /** Format: date */
      readonly effectiveFrom: string;
      /** @enum {string} */
      readonly mode: 'PER_WEEKDAY' | 'WEEKLY_TOTAL';
    };
    readonly CapacitySummaryCommitment: {
      /** Format: uuid */
      readonly commitmentId: string;
      /** Format: int32 */
      readonly minutes: number;
      readonly title: string;
    };
    readonly CapacitySummaryConflict: {
      readonly message: string;
      /** Format: int32 */
      readonly minutes: number;
      /** @enum {string} */
      readonly type: 'NO_AVAILABILITY' | 'COMMITMENTS_EXCEED_AVAILABILITY' | 'OVER_CAPACITY';
    };
    readonly CapacitySummaryPlan: {
      /** Format: uuid */
      readonly goalId: string;
      readonly goalTitle: string;
      /** Format: int32 */
      readonly minutesPerWeek: number;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly nodeTitle: string | null;
    };
    readonly CapacitySummaryUnplannedEstimate: {
      /** Format: int32 */
      readonly expectedWeeklyEffortMinutes: number;
      /** Format: uuid */
      readonly goalId: string;
      readonly goalTitle: string;
    };
    readonly CapacityTimePlan: {
      readonly entries: readonly components['schemas']['CapacityTimePlanEntry'][];
      /** Format: uuid */
      readonly goalId: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly CapacityTimePlanEntry: {
      /** Format: int32 */
      readonly minutesPerWeek: number;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      /** Format: date */
      readonly periodFrom: string;
      /** Format: date */
      readonly periodTo: string | null;
    };
    readonly CapacityTimePlanEntryRequest: {
      /** Format: int32 */
      readonly minutesPerWeek: number;
      /**
       * Format: uuid
       * @description A node of the goal; null plans the goal as a whole
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /**
       * Format: date
       * @example 2026-11-02
       */
      readonly periodFrom: string;
      /**
       * Format: date
       * @description Last day; open-ended if null
       */
      readonly periodTo?: string | null;
    };
    readonly CapacityTimePlanRequest: {
      readonly entries: readonly components['schemas']['CapacityTimePlanEntryRequest'][];
    };
    readonly ConnectionImpact: {
      /** @enum {string} */
      readonly category:
        'INCOME' | 'EXPENSE' | 'SAVINGS' | 'ASSET' | 'LIABILITY' | 'DEBT_SERVICE' | 'ONE_TIME_COST';
      readonly effectiveFrom: components['schemas']['PlannedDate'];
      readonly effectiveTo: components['schemas']['PlannedDate'] | null;
      /** @enum {string} */
      readonly frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | 'CUSTOM';
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly impactId: string;
      readonly money: components['schemas']['Money'];
      /** @description The owner's notes and assumptions */
      readonly notes: string | null;
      /** @enum {string} */
      readonly state: 'PLANNED' | 'SCENARIO' | 'COMMITTED' | 'REALIZED';
      readonly title: string;
    };
    readonly CurrencyProjection: {
      /** @example EUR */
      readonly currency: string;
      readonly months: readonly components['schemas']['ProjectionMonth'][];
      readonly totals: components['schemas']['ProjectionFigures'];
    };
    readonly Dashboard: {
      readonly activeGoals: readonly components['schemas']['DashboardGoal'][];
      readonly focus: components['schemas']['DashboardFocus'] | null;
      readonly inProgress: readonly components['schemas']['DashboardNodeRef'][];
      readonly lifeBalance: readonly components['schemas']['LifeBalanceEntry'][];
      /** @description The current month; null without baseline items or impacts in it */
      readonly moneySnapshot: components['schemas']['MoneySnapshot'] | null;
      readonly recentAchievements: readonly components['schemas']['RecentAchievement'][];
      readonly summary: components['schemas']['DashboardSummary'];
      /** @description The current week (Monday to Sunday); null without availability, commitments or plans */
      readonly timeCapacity: components['schemas']['DashboardTimeCapacity'] | null;
      /** Format: date */
      readonly today: string;
      readonly upcomingDeadlines: readonly components['schemas']['UpcomingDeadline'][];
    };
    readonly DashboardAvailability: {
      /** @enum {string} */
      readonly state: 'AVAILABLE' | 'LOCKED' | 'OVERRIDDEN';
    };
    readonly DashboardFocus: {
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly nodeId: string;
      /** @example NEXT_AVAILABLE_NODE */
      readonly reason: string;
      readonly title: string;
    };
    readonly DashboardGoal: {
      /** Format: int32 */
      readonly achievedWaypoints: number;
      /** Format: uuid */
      readonly id: string;
      readonly keyDates: readonly components['schemas']['KeyDate'][];
      readonly nextNode: components['schemas']['DashboardNextNode'] | null;
      /** @enum {string} */
      readonly primaryAreaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      readonly progress: components['schemas']['Progress'] | null;
      readonly reward: components['schemas']['GoalReward'] | null;
      readonly targetDate: components['schemas']['PlannedDate'] | null;
      readonly title: string;
    };
    readonly DashboardNextNode: {
      readonly availability: components['schemas']['DashboardAvailability'];
      readonly dueDate: components['schemas']['PlannedDate'] | null;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly nodeType: 'MILESTONE' | 'CHECKPOINT' | 'TASK';
      readonly progress: components['schemas']['Progress'] | null;
      /** @enum {string} */
      readonly status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'SKIPPED' | 'CANCELLED';
      readonly title: string;
    };
    readonly DashboardNodeRef: {
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly nodeId: string;
      /** @enum {string} */
      readonly nodeType: 'MILESTONE' | 'CHECKPOINT' | 'TASK';
      readonly title: string;
    };
    readonly DashboardSummary: {
      /** Format: int32 */
      readonly achievedWaypoints: number;
      /** Format: int32 */
      readonly activeGoals: number;
    };
    readonly DashboardTimeCapacity: {
      /**
       * Format: int32
       * @description null without availability in effect
       */
      readonly availableMinutes: number | null;
      /** Format: int32 */
      readonly committedMinutes: number;
      readonly conflicts: readonly components['schemas']['CapacitySummaryConflict'][];
      /**
       * Format: int32
       * @description availableMinutes − committedMinutes; may be negative
       */
      readonly freeMinutes: number | null;
      /** Format: int32 */
      readonly plannedMinutes: number;
      /**
       * Format: int32
       * @description Expected weekly effort of active goals without a plan entry
       */
      readonly unplannedEstimateMinutes: number;
      /** Format: date */
      readonly weekEnd: string;
      /** Format: date */
      readonly weekStart: string;
    };
    readonly DependencyRequest: {
      /** Format: uuid */
      readonly dependentNodeId: string;
      /** Format: uuid */
      readonly prerequisiteNodeId: string;
    };
    readonly ExcludedNode: {
      /** Format: uuid */
      readonly nodeId: string;
      readonly title: string;
    };
    readonly Expense: {
      /** @enum {string} */
      readonly category:
        | 'RENT'
        | 'GROCERIES'
        | 'HOUSEHOLD'
        | 'INTERNET'
        | 'ELECTRICITY'
        | 'INSURANCE'
        | 'GYM'
        | 'CLOTHES'
        | 'HOBBIES'
        | 'STREAMING'
        | 'ONLINE_COURSES'
        | 'EDUCATION'
        | 'PUBLIC_TRANSPORT'
        | 'DEBT_SERVICE'
        | 'OTHER';
      /** Format: date */
      readonly effectiveFrom: string;
      /** Format: date */
      readonly effectiveTo?: string | null;
      /** @enum {string} */
      readonly frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
      /** Format: uuid */
      readonly id: string;
      readonly money: components['schemas']['Money'];
      readonly name?: string | null;
      readonly notes?: string | null;
      /** Format: uuid */
      readonly originImpactId?: string | null;
    };
    readonly ExpenseInput: {
      /** @enum {string} */
      readonly category:
        | 'RENT'
        | 'GROCERIES'
        | 'HOUSEHOLD'
        | 'INTERNET'
        | 'ELECTRICITY'
        | 'INSURANCE'
        | 'GYM'
        | 'CLOTHES'
        | 'HOBBIES'
        | 'STREAMING'
        | 'ONLINE_COURSES'
        | 'EDUCATION'
        | 'PUBLIC_TRANSPORT'
        | 'DEBT_SERVICE'
        | 'OTHER';
      /** Format: date */
      readonly effectiveFrom: string;
      /** Format: date */
      readonly effectiveTo?: string | null;
      /** @enum {string} */
      readonly frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
      /**
       * Format: uuid
       * @description Omit to add a new item
       */
      readonly id?: string | null;
      readonly money: components['schemas']['Money'];
      /** @example Liability insurance */
      readonly name?: string | null;
      readonly notes?: string | null;
    };
    readonly FinancialBaseline: {
      readonly expenses: readonly components['schemas']['Expense'][];
      readonly incomeSources: readonly components['schemas']['IncomeSource'][];
      readonly savingPositions: readonly components['schemas']['SavingPosition'][];
      /** Format: date-time */
      readonly updatedAt?: string | null;
      /** Format: int64 */
      readonly version: number;
    };
    readonly FinancialBaselineRequest: {
      readonly expenses: readonly components['schemas']['ExpenseInput'][];
      readonly incomeSources: readonly components['schemas']['IncomeSourceInput'][];
      readonly savingPositions: readonly components['schemas']['SavingPositionInput'][];
    };
    readonly Goal: {
      /** Format: int32 */
      readonly achievedWaypoints: number;
      /** Format: date-time */
      readonly archivedAt: string | null;
      /** Format: date-time */
      readonly completedAt: string | null;
      /** Format: date-time */
      readonly createdAt: string;
      readonly description: string | null;
      /** Format: int32 */
      readonly expectedWeeklyEffortMinutes: number | null;
      /** Format: uuid */
      readonly id: string;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly manualProgressPercent: string | null;
      readonly nextAvailableNode: components['schemas']['GoalNodeRef'] | null;
      readonly outcome: string | null;
      /** @enum {string} */
      readonly primaryAreaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      /** @enum {string|null} */
      readonly priority: 'LOW' | 'MEDIUM' | 'HIGH' | null;
      readonly progress: components['schemas']['Progress'] | null;
      /** @enum {string} */
      readonly progressPolicy: 'DERIVED' | 'MANUAL';
      readonly reward: components['schemas']['GoalReward'] | null;
      readonly secondaryAreas: readonly components['schemas']['SecondaryArea'][];
      readonly startDate: components['schemas']['PlannedDate'] | null;
      /** @enum {string} */
      readonly status: 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'ARCHIVED';
      readonly targetDate: components['schemas']['PlannedDate'] | null;
      readonly title: string;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly GoalChange: {
      /** @example NODE_STATUS_CHANGED */
      readonly changeType: string;
      readonly details: {
        readonly [key: string]: unknown;
      };
      /** Format: uuid */
      readonly id: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      /** Format: date-time */
      readonly occurredAt: string;
      readonly system: boolean;
    };
    readonly GoalConnection: {
      /** @enum {string} */
      readonly areaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      /** Format: uuid */
      readonly goalId: string;
      readonly goalTitle: string;
      /**
       * @description Opaque and stable; an association is identified by its goal and Life Dimension, a possible impact by its goal and impact
       * @example 6f1d2c8e-4b7a-4f0e-9a51-2d3c4b5a6e7f:CAREER
       */
      readonly id: string;
      /** @description The financial impact of a POSSIBLE_IMPACT; null for associations */
      readonly impact: components['schemas']['ConnectionImpact'] | null;
      /** @enum {string} */
      readonly kind: 'ASSOCIATION' | 'POSSIBLE_IMPACT';
      /** @description true for the goal's primary Life Dimension */
      readonly primary: boolean;
      /** @description Confirmed by the owner; associations are always confirmed, possible impacts once COMMITTED or REALIZED */
      readonly verified: boolean;
      /**
       * @description Contribution weight of a secondary Life Dimension, 0 < weight ≤ 1 (FQ-20); null for the primary one, and for a secondary one without a weight (counts as 1)
       * @example 0.3
       */
      readonly weight: string | null;
    };
    readonly GoalCreateRequest: {
      readonly description?: string | null;
      /** Format: int32 */
      readonly expectedWeeklyEffortMinutes?: number | null;
      /**
       * @description Only with progressPolicy MANUAL
       * @example 1250.00
       */
      readonly manualProgressPercent?: string | null;
      readonly outcome?: string | null;
      /**
       * @example CAREER
       * @enum {string}
       */
      readonly primaryAreaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      /** @enum {string|null} */
      readonly priority?: 'LOW' | 'MEDIUM' | 'HIGH' | null;
      /**
       * @description Default DERIVED
       * @enum {string|null}
       */
      readonly progressPolicy?: 'DERIVED' | 'MANUAL' | null;
      readonly secondaryAreas?: readonly components['schemas']['SecondaryArea'][] | null;
      readonly startDate?: components['schemas']['PlannedDate'] | null;
      /**
       * @description Default DRAFT
       * @enum {string|null}
       */
      readonly status?: 'DRAFT' | 'ACTIVE' | 'PAUSED' | null;
      readonly targetDate?: components['schemas']['PlannedDate'] | null;
      /** @example Master's degree */
      readonly title: string;
    };
    readonly GoalDependency: {
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly dependentNodeId: string;
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly id: string;
      /** Format: uuid */
      readonly prerequisiteNodeId: string;
    };
    readonly GoalImpact: {
      readonly accountCategory?: string | null;
      /** @description The actual baseline item a realised impact created or linked */
      readonly baselineItem?: components['schemas']['BaselineItemRef'] | null;
      /** @enum {string} */
      readonly category:
        'INCOME' | 'EXPENSE' | 'SAVINGS' | 'ASSET' | 'LIABILITY' | 'DEBT_SERVICE' | 'ONE_TIME_COST';
      readonly confidence?: components['schemas']['MoneyRange'] | null;
      /** Format: date-time */
      readonly createdAt: string;
      readonly effectiveFrom: components['schemas']['PlannedDate'];
      readonly effectiveTo?: components['schemas']['PlannedDate'] | null;
      /** @enum {string} */
      readonly frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | 'CUSTOM';
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly id: string;
      readonly money: components['schemas']['Money'];
      /** Format: uuid */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /** Format: date-time */
      readonly realizedAt?: string | null;
      /** @description Empty unless frequency is CUSTOM */
      readonly schedule: readonly components['schemas']['ScheduleItem'][];
      /** @enum {string} */
      readonly state: 'PLANNED' | 'SCENARIO' | 'COMMITTED' | 'REALIZED';
      readonly title: string;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly GoalImpactCreateRequest: {
      /** @description The baseline category a realised impact uses: an IncomeKind for INCOME, an ExpenseCategory for EXPENSE and DEBT_SERVICE, a SavingCategory for SAVINGS and ASSET; null otherwise (OTHER when omitted) */
      readonly accountCategory?: string | null;
      /** @enum {string} */
      readonly category:
        'INCOME' | 'EXPENSE' | 'SAVINGS' | 'ASSET' | 'LIABILITY' | 'DEBT_SERVICE' | 'ONE_TIME_COST';
      readonly confidence?: components['schemas']['MoneyRange'] | null;
      readonly effectiveFrom: components['schemas']['PlannedDate'];
      readonly effectiveTo?: components['schemas']['PlannedDate'] | null;
      /** @enum {string} */
      readonly frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | 'CUSTOM';
      /** Format: uuid */
      readonly goalId: string;
      readonly money: components['schemas']['Money'];
      /**
       * Format: uuid
       * @description A node of the goal
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /** @description CUSTOM only: 1 to 120 items summing to money */
      readonly schedule?: readonly components['schemas']['ScheduleItem'][] | null;
      /**
       * @description Default PLANNED
       * @enum {string|null}
       */
      readonly state?: 'PLANNED' | 'SCENARIO' | 'COMMITTED' | null;
      /** @example Tuition */
      readonly title: string;
    };
    readonly GoalImpactPatch: {
      /** @description The baseline category a realised impact uses: an IncomeKind for INCOME, an ExpenseCategory for EXPENSE and DEBT_SERVICE, a SavingCategory for SAVINGS and ASSET; null otherwise (OTHER when omitted) */
      readonly accountCategory?: string;
      /** @enum {string} */
      readonly category?:
        'INCOME' | 'EXPENSE' | 'SAVINGS' | 'ASSET' | 'LIABILITY' | 'DEBT_SERVICE' | 'ONE_TIME_COST';
      readonly confidence?: components['schemas']['MoneyRange'];
      readonly effectiveFrom?: components['schemas']['PlannedDate'];
      readonly effectiveTo?: components['schemas']['PlannedDate'];
      /** @enum {string} */
      readonly frequency?: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | 'CUSTOM';
      readonly money?: components['schemas']['Money'];
      /** Format: uuid */
      readonly nodeId?: string;
      readonly notes?: string;
      readonly schedule?: readonly components['schemas']['ScheduleItem'][];
      /** @enum {string} */
      readonly state?: 'PLANNED' | 'SCENARIO' | 'COMMITTED';
      readonly title?: string;
    };
    readonly GoalLink: {
      /** Format: date-time */
      readonly createdAt: string;
      readonly description: string | null;
      /** Format: date */
      readonly effectiveFrom: string | null;
      /** Format: date */
      readonly effectiveTo: string | null;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly linkType: 'SUPPORTS' | 'DEPENDS_ON' | 'CONFLICTS_WITH' | 'AFFECTS' | 'RELATED_TO';
      /** Format: uuid */
      readonly sourceGoalId: string;
      /** Format: uuid */
      readonly targetGoalId: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly GoalLinkRequest: {
      readonly description?: string | null;
      /** Format: date */
      readonly effectiveFrom?: string | null;
      /** Format: date */
      readonly effectiveTo?: string | null;
      /** @enum {string} */
      readonly linkType: 'SUPPORTS' | 'DEPENDS_ON' | 'CONFLICTS_WITH' | 'AFFECTS' | 'RELATED_TO';
      /** Format: uuid */
      readonly targetGoalId: string;
    };
    readonly GoalNode: {
      readonly availability: components['schemas']['NodeAvailability'];
      /** Format: int32 */
      readonly childCount: number;
      /** Format: date-time */
      readonly completedAt: string | null;
      /** Format: date-time */
      readonly createdAt: string;
      readonly description: string | null;
      readonly dueDate: components['schemas']['PlannedDate'] | null;
      /** Format: int32 */
      readonly effortEstimateMinutes: number | null;
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly id: string;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly manualProgressPercent: string | null;
      /** @enum {string} */
      readonly nodeType: 'MILESTONE' | 'CHECKPOINT' | 'TASK';
      /** Format: int64 */
      readonly noteCount: number;
      readonly outcome: string | null;
      /** Format: uuid */
      readonly parentId: string | null;
      readonly progress: components['schemas']['Progress'] | null;
      /** @enum {string} */
      readonly progressPolicy: 'DERIVED' | 'MANUAL';
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly progressWeight: string;
      readonly reward: components['schemas']['GoalReward'] | null;
      /** Format: int32 */
      readonly sortOrder: number;
      readonly startDate: components['schemas']['PlannedDate'] | null;
      /** @enum {string} */
      readonly status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'SKIPPED' | 'CANCELLED';
      readonly title: string;
      /** @enum {string} */
      readonly unlockCondition: 'ALL' | 'ANY';
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly GoalNodeRef: {
      /** Format: uuid */
      readonly id: string;
      readonly title: string;
    };
    readonly GoalNote: {
      readonly body: string;
      /** Format: date-time */
      readonly createdAt: string;
      /** @enum {string} */
      readonly format: 'PLAIN' | 'MARKDOWN';
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly id: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly GoalPatch: {
      readonly description?: string | null;
      /** Format: int32 */
      readonly expectedWeeklyEffortMinutes?: number | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly manualProgressPercent?: string | null;
      readonly outcome?: string | null;
      /** @enum {string} */
      readonly primaryAreaKey?:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      /** @enum {string|null} */
      readonly priority?: 'LOW' | 'MEDIUM' | 'HIGH' | null;
      /** @enum {string} */
      readonly progressPolicy?: 'DERIVED' | 'MANUAL';
      readonly secondaryAreas?: readonly components['schemas']['SecondaryArea'][] | null;
      readonly startDate?: components['schemas']['PlannedDate'] | null;
      /** @enum {string} */
      readonly status?: 'DRAFT' | 'ACTIVE' | 'PAUSED';
      readonly targetDate?: components['schemas']['PlannedDate'] | null;
      readonly title?: string;
    };
    readonly GoalReward: {
      readonly description: string;
      /** @enum {string} */
      readonly status: 'PLANNED' | 'EARNED' | 'REDEEMED';
    };
    readonly GoalSummary: {
      /** Format: int32 */
      readonly achievedWaypoints: number;
      /** Format: uuid */
      readonly id: string;
      readonly nextAvailableNode: components['schemas']['GoalNodeRef'] | null;
      /** @enum {string} */
      readonly primaryAreaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      readonly progress: components['schemas']['Progress'] | null;
      readonly reward: components['schemas']['GoalReward'] | null;
      /** @enum {string} */
      readonly status: 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'ARCHIVED';
      readonly targetDate: components['schemas']['PlannedDate'] | null;
      readonly title: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly GoalTree: {
      /** Format: uuid */
      readonly goalId: string;
      /** Format: int64 */
      readonly goalVersion: number;
      readonly nodes: readonly components['schemas']['GoalNode'][];
    };
    readonly Height: {
      /** @enum {string} */
      readonly unit: 'CM' | 'IN';
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 180
       */
      readonly value: string;
    };
    readonly IkigaiArea: {
      /** @example area-career */
      readonly colorToken: string;
      readonly focused: boolean;
      readonly hidden: boolean;
      /** @enum {string} */
      readonly key: 'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      /** @example Career / Profession */
      readonly label: string;
      /** Format: int32 */
      readonly sortOrder: number;
      /** Format: int64 */
      readonly version: number;
    };
    readonly IkigaiAreaPatch: {
      /** @example area-career */
      readonly colorToken?: string | null;
      readonly focused?: boolean;
      readonly hidden?: boolean;
      /** @example Career */
      readonly label?: string | null;
      /** Format: int32 */
      readonly sortOrder?: number;
    };
    readonly IncomeSource: {
      /** @enum {string} */
      readonly basis: 'GROSS' | 'NET' | 'UNKNOWN';
      /** Format: date */
      readonly effectiveFrom: string;
      /** Format: date */
      readonly effectiveTo?: string | null;
      /** @enum {string} */
      readonly frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly kind: 'EMPLOYMENT' | 'FREELANCE' | 'RENTAL' | 'OTHER';
      readonly money: components['schemas']['Money'];
      readonly name: string;
      readonly notes?: string | null;
      /** Format: uuid */
      readonly originImpactId?: string | null;
    };
    readonly IncomeSourceInput: {
      /** @enum {string} */
      readonly basis: 'GROSS' | 'NET' | 'UNKNOWN';
      /** Format: date */
      readonly effectiveFrom: string;
      /** Format: date */
      readonly effectiveTo?: string | null;
      /** @enum {string} */
      readonly frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
      /**
       * Format: uuid
       * @description Omit to add a new item
       */
      readonly id?: string | null;
      /** @enum {string} */
      readonly kind: 'EMPLOYMENT' | 'FREELANCE' | 'RENTAL' | 'OTHER';
      readonly money: components['schemas']['Money'];
      /** @example Salary */
      readonly name: string;
      readonly notes?: string | null;
    };
    readonly JsonNode: unknown;
    readonly KeyDate: {
      readonly date: components['schemas']['PlannedDate'] | null;
      /** Format: uuid */
      readonly nodeId: string;
      readonly title: string;
    };
    readonly LifeBalanceEntry: {
      /** Format: int32 */
      readonly activeGoals: number;
      /** @enum {string} */
      readonly areaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      readonly label: string;
      readonly progress: components['schemas']['Progress'] | null;
    };
    readonly LockOverride: {
      /** Format: date-time */
      readonly createdAt: string;
      readonly reason: string;
    };
    readonly LockOverrideRequest: {
      /** @example Admission confirmed by e-mail */
      readonly reason: string;
    };
    readonly LockReason: {
      /** Format: uuid */
      readonly prerequisiteNodeId: string;
      /** @enum {string} */
      readonly status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'SKIPPED' | 'CANCELLED';
      readonly title: string;
    };
    /** @description An amount in one ISO 4217 currency. Entered amounts are never negative; the direction comes from the category. Calculated results (e.g. net cash flow) can be negative. */
    readonly Money: {
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly amount: string;
      /** @example EUR */
      readonly currency: string;
    };
    readonly MoneyRange: {
      readonly high: components['schemas']['Money'];
      readonly low: components['schemas']['Money'];
    };
    readonly MoneySnapshot: {
      /** Format: int64 */
      readonly baselineVersion: number;
      readonly currencies: readonly components['schemas']['MoneySnapshotCurrency'][];
      /** @example 2027-01 */
      readonly month: string;
    };
    readonly MoneySnapshotCurrency: {
      /** @example EUR */
      readonly currency: string;
      readonly expenses: components['schemas']['Money'];
      /** @description Committed impacts */
      readonly goalCosts: components['schemas']['Money'];
      /** @description Committed impacts */
      readonly goalIncome: components['schemas']['Money'];
      readonly income: components['schemas']['Money'];
      /** @description income − expenses − goalCosts + goalIncome */
      readonly net: components['schemas']['Money'];
      /** @description net − savings */
      readonly netAfterSavings: components['schemas']['Money'];
      readonly planned: components['schemas']['MoneySnapshotPlanned'];
      readonly savings: components['schemas']['Money'];
    };
    readonly MoneySnapshotPlanned: {
      readonly goalCosts: components['schemas']['Money'];
      readonly goalIncome: components['schemas']['Money'];
      readonly savings: components['schemas']['Money'];
    };
    readonly NodeAvailability: {
      readonly override: components['schemas']['LockOverride'] | null;
      readonly reasons: readonly components['schemas']['LockReason'][];
      /** @enum {string} */
      readonly state: 'AVAILABLE' | 'LOCKED' | 'OVERRIDDEN';
    };
    readonly NodeContribution: {
      readonly counted: boolean;
      /** Format: int32 */
      readonly depth: number;
      /** Format: uuid */
      readonly nodeId: string;
      /** @enum {string} */
      readonly nodeType: 'MILESTONE' | 'CHECKPOINT' | 'TASK';
      /** Format: uuid */
      readonly parentId: string | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly percent: string | null;
      /** @enum {string} */
      readonly policy: 'DERIVED' | 'MANUAL';
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly progressWeight: string;
      /** @enum {string} */
      readonly status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'SKIPPED' | 'CANCELLED';
      readonly title: string;
    };
    readonly NodeCreateRequest: {
      readonly description?: string | null;
      readonly dueDate?: components['schemas']['PlannedDate'] | null;
      /** Format: int32 */
      readonly effortEstimateMinutes?: number | null;
      /**
       * @description Only with progressPolicy MANUAL
       * @example 1250.00
       */
      readonly manualProgressPercent?: string | null;
      /** @enum {string} */
      readonly nodeType: 'MILESTONE' | 'CHECKPOINT' | 'TASK';
      readonly outcome?: string | null;
      /** Format: uuid */
      readonly parentId?: string | null;
      /**
       * @description Default DERIVED
       * @enum {string|null}
       */
      readonly progressPolicy?: 'DERIVED' | 'MANUAL' | null;
      /**
       * @description Default 1
       * @example 1250.00
       */
      readonly progressWeight?: string | null;
      readonly startDate?: components['schemas']['PlannedDate'] | null;
      /** @example Semester 1 */
      readonly title: string;
    };
    readonly NodeFocus: {
      readonly breadcrumbs: readonly components['schemas']['GoalNodeRef'][];
      readonly children: readonly components['schemas']['GoalNode'][];
      readonly node: components['schemas']['GoalNode'];
    };
    readonly NodePatch: {
      readonly description?: string | null;
      readonly dueDate?: components['schemas']['PlannedDate'] | null;
      /** Format: int32 */
      readonly effortEstimateMinutes?: number | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly manualProgressPercent?: string | null;
      /** @enum {string} */
      readonly nodeType?: 'MILESTONE' | 'CHECKPOINT' | 'TASK';
      readonly outcome?: string | null;
      /**
       * Format: uuid
       * @description New parent; null moves the node to the top level
       */
      readonly parentId?: string | null;
      /** @enum {string} */
      readonly progressPolicy?: 'DERIVED' | 'MANUAL';
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly progressWeight?: string;
      /** Format: int32 */
      readonly sortOrder?: number;
      readonly startDate?: components['schemas']['PlannedDate'] | null;
      /** @enum {string} */
      readonly status?: 'NOT_STARTED' | 'IN_PROGRESS' | 'SKIPPED' | 'CANCELLED';
      readonly title?: string;
    };
    readonly NoteCreateRequest: {
      readonly body: string;
      /**
       * @description Default PLAIN
       * @enum {string|null}
       */
      readonly format?: 'PLAIN' | 'MARKDOWN' | null;
      /** Format: uuid */
      readonly nodeId?: string | null;
    };
    readonly NotePatch: {
      readonly body?: string;
      /** @enum {string} */
      readonly format?: 'PLAIN' | 'MARKDOWN';
    };
    readonly Onboarding: {
      /** Format: date-time */
      readonly completedAt: string | null;
      /** @enum {string} */
      readonly status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
      readonly steps: readonly components['schemas']['OnboardingStep'][];
    };
    readonly OnboardingStep: {
      /** @enum {string} */
      readonly key: 'areas' | 'preferences' | 'personal-context' | 'financial-baseline';
      /** @enum {string} */
      readonly status: 'NOT_STARTED' | 'COMPLETED' | 'SKIPPED';
    };
    readonly OnboardingStepRequest: {
      readonly payload?: components['schemas']['JsonNode'] | null;
      /** @enum {string} */
      readonly status: 'COMPLETED' | 'SKIPPED';
    };
    readonly PageMetadata: {
      /** Format: int64 */
      readonly number: number;
      /** Format: int64 */
      readonly size: number;
      /** Format: int64 */
      readonly totalElements: number;
      /** Format: int64 */
      readonly totalPages: number;
    };
    readonly PageResponseCapacityCommitment: {
      readonly content: readonly components['schemas']['CapacityCommitment'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseGoalChange: {
      readonly content: readonly components['schemas']['GoalChange'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseGoalImpact: {
      readonly content: readonly components['schemas']['GoalImpact'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseGoalNote: {
      readonly content: readonly components['schemas']['GoalNote'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseGoalSummary: {
      readonly content: readonly components['schemas']['GoalSummary'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseProjectionSnapshot: {
      readonly content: readonly components['schemas']['ProjectionSnapshot'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseScenario: {
      readonly content: readonly components['schemas']['Scenario'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PersonalContext: {
      readonly height: components['schemas']['Height'] | null;
      /** @enum {string|null} */
      readonly relationshipStatus:
        | 'SINGLE'
        | 'IN_RELATIONSHIP'
        | 'MARRIED_OR_CIVIL_PARTNERSHIP'
        | 'SEPARATED_OR_DIVORCED'
        | 'WIDOWED'
        | 'OTHER'
        | null;
      readonly weight: components['schemas']['Weight'] | null;
    };
    /** @description A date with a precision; MONTH, QUARTER and YEAR dates are normalised to the period start. */
    readonly PlannedDate: {
      /**
       * Format: date
       * @example 2027-07-01
       */
      readonly date: string;
      /** @enum {string} */
      readonly precision: 'DAY' | 'MONTH' | 'QUARTER' | 'YEAR' | 'APPROXIMATE';
    };
    readonly Preferences: {
      /** @example EUR */
      readonly currency: string;
      /** @example de-DE */
      readonly locale: string;
      /** @enum {string} */
      readonly measurementSystem: 'METRIC' | 'IMPERIAL';
      /** @enum {string} */
      readonly theme: 'SYSTEM' | 'LIGHT' | 'DARK';
      /** @example Europe/Berlin */
      readonly timezone: string;
      /** @enum {string} */
      readonly weekStart:
        'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
    };
    /** @description RFC 9457 Problem Details with Atlas extension members */
    readonly Problem: {
      /** @description Stable error code (API-CONTRACT §4) */
      readonly code: string;
      readonly detail?: string;
      readonly errors?: readonly {
        readonly code: string;
        readonly field: string;
        readonly message: string;
      }[];
      /** Format: uri-reference */
      readonly instance?: string;
      /** Format: int32 */
      readonly status: number;
      readonly title: string;
      /** @description Correlation ID, only on 5xx */
      readonly traceId?: string;
      /** Format: uri-reference */
      readonly type: string;
    };
    readonly ProfileRequest: {
      readonly displayName?: string | null;
      readonly personalContext?: components['schemas']['PersonalContext'] | null;
      readonly preferences: components['schemas']['Preferences'];
    };
    readonly ProfileResponse: {
      readonly displayName: string | null;
      readonly personalContext: components['schemas']['PersonalContext'];
      readonly preferences: components['schemas']['Preferences'];
      /** Format: int64 */
      readonly version: number;
    };
    readonly Progress: {
      /** @example 2 */
      readonly countedWeight?: string | null;
      readonly excludedNodes?: readonly components['schemas']['ExcludedNode'][] | null;
      /** @example 42.5 */
      readonly percent: string;
      /** @enum {string|null} */
      readonly policy?: 'DERIVED' | 'MANUAL' | null;
      /** @example 5 */
      readonly totalWeight?: string | null;
    };
    readonly ProgressExplanation: {
      /** Format: uuid */
      readonly goalId: string;
      readonly nodes: readonly components['schemas']['NodeContribution'][];
      /** @enum {string} */
      readonly policy: 'DERIVED' | 'MANUAL';
      readonly progress: components['schemas']['Progress'] | null;
    };
    readonly Projection: {
      readonly assumptions: readonly string[];
      /** Format: int64 */
      readonly baselineVersion: number;
      /** @example 1 */
      readonly calculationVersion: string;
      /** @description Sorted by currency; never converted */
      readonly currencies: readonly components['schemas']['CurrencyProjection'][];
      /** @example 2027-01 */
      readonly from: string;
      readonly inputs: readonly components['schemas']['ProjectionInput'][];
      /**
       * Format: int32
       * @example 12
       */
      readonly months: number;
      /** @description null: baseline and COMMITTED impacts only */
      readonly scenario?: components['schemas']['ProjectionScenario'] | null;
    };
    readonly ProjectionFigures: {
      readonly expenses: components['schemas']['Money'];
      /** @description EXPENSE, DEBT_SERVICE and ONE_TIME_COST impacts */
      readonly goalCosts: components['schemas']['Money'];
      readonly goalIncome: components['schemas']['Money'];
      readonly income: components['schemas']['Money'];
      readonly net: components['schemas']['Money'];
      readonly netAfterSavings: components['schemas']['Money'];
      /** @description Baseline contributions and SAVINGS impacts */
      readonly savings: components['schemas']['Money'];
    };
    readonly ProjectionInput: {
      /** @description Months with an amount */
      readonly amounts: readonly components['schemas']['ProjectionMonthAmount'][];
      /** @description The item's or impact's category or kind */
      readonly category: string;
      /** Format: date */
      readonly effectiveFrom?: string | null;
      /** Format: date */
      readonly effectiveTo?: string | null;
      /** @enum {string|null} */
      readonly excludedReason?:
        | 'REALIZED'
        | 'NOT_COMMITTED'
        | 'NOT_IN_SCENARIO'
        | 'NOT_CASH_FLOW'
        | 'OUTSIDE_PERIOD'
        | null;
      /**
       * @description null for saving balances
       * @enum {string|null}
       */
      readonly frequency?:
        'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | 'CUSTOM' | null;
      /**
       * Format: uuid
       * @description Goal impacts only
       */
      readonly goalId?: string | null;
      /** Format: uuid */
      readonly id: string;
      /**
       * @description The line it counts in; null when excluded
       * @enum {string|null}
       */
      readonly line?: 'INCOME' | 'EXPENSES' | 'SAVINGS' | 'GOAL_INCOME' | 'GOAL_COSTS' | null;
      readonly money: components['schemas']['Money'];
      /** @description Item name or impact title */
      readonly name?: string | null;
      /**
       * @description Goal impacts only
       * @enum {string|null}
       */
      readonly state?: 'PLANNED' | 'SCENARIO' | 'COMMITTED' | 'REALIZED' | null;
      /** @enum {string} */
      readonly type: 'INCOME_SOURCE' | 'EXPENSE' | 'SAVING_POSITION' | 'GOAL_IMPACT';
      /**
       * Format: int64
       * @description Impact version, or the baseline version for baseline items
       */
      readonly version: number;
    };
    readonly ProjectionMonth: {
      readonly figures: components['schemas']['ProjectionFigures'];
      /** @example 2027-01 */
      readonly month: string;
    };
    readonly ProjectionMonthAmount: {
      readonly money: components['schemas']['Money'];
      /** @example 2027-01 */
      readonly month: string;
    };
    readonly ProjectionScenario: {
      readonly assumptionNotes?: string | null;
      /** Format: uuid */
      readonly id: string;
      readonly name: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly ProjectionSnapshot: {
      readonly calculationVersion: string;
      /** @example 2027-01 */
      readonly from: string;
      /** Format: date-time */
      readonly generatedAt: string;
      /** Format: uuid */
      readonly id: string;
      readonly label?: string | null;
      /** Format: int32 */
      readonly months: number;
      /** @description The stored projection (not included in lists) */
      readonly projection?: components['schemas']['Projection'] | null;
      /**
       * Format: uuid
       * @description null without a scenario or after it was deleted
       */
      readonly scenarioId?: string | null;
      /** @description The scenario's name when the snapshot was taken */
      readonly scenarioName?: string | null;
    };
    readonly ProjectionSnapshotRequest: {
      /**
       * @description YYYY-MM, default the current month
       * @example 2027-01
       */
      readonly from?: string | null;
      /** @example Before the move */
      readonly label?: string | null;
      /**
       * Format: int32
       * @description 1 to 120, default 12
       */
      readonly months?: number | null;
      /** Format: uuid */
      readonly scenarioId?: string | null;
    };
    readonly RealizeImpactRequest: {
      /**
       * Format: uuid
       * @description An existing, unlinked baseline item of the matching list to link instead of creating one
       */
      readonly baselineItemId?: string | null;
    };
    readonly RecentAchievement: {
      /** Format: date-time */
      readonly completedAt: string;
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly nodeId: string;
      /** @enum {string} */
      readonly nodeType: 'MILESTONE' | 'CHECKPOINT' | 'TASK';
      readonly title: string;
    };
    readonly RewardCounts: {
      /** Format: int32 */
      readonly earned: number;
      /** Format: int32 */
      readonly planned: number;
      /** Format: int32 */
      readonly redeemed: number;
    };
    readonly RewardItem: {
      /** @enum {string} */
      readonly areaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      readonly description: string;
      /** Format: date-time */
      readonly earnedAt: string | null;
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      /** Format: date-time */
      readonly redeemedAt: string | null;
      readonly sourceTitle: string;
      /** @enum {string} */
      readonly status: 'PLANNED' | 'EARNED' | 'REDEEMED';
    };
    readonly RewardOverview: {
      readonly achievedWaypoints: readonly components['schemas']['AchievedWaypoint'][];
      readonly rewards: readonly components['schemas']['RewardItem'][];
      readonly summary: components['schemas']['RewardCounts'];
    };
    readonly RewardRequest: {
      /** @example Weekend trip */
      readonly description: string;
    };
    readonly RewardResponse: {
      readonly description: string;
      /** Format: date-time */
      readonly earnedAt: string | null;
      /** Format: date-time */
      readonly redeemedAt: string | null;
      /** @enum {string} */
      readonly status: 'PLANNED' | 'EARNED' | 'REDEEMED';
    };
    readonly SavingPosition: {
      /** @enum {string} */
      readonly category: 'EMERGENCY_RESERVE' | 'ETF' | 'STOCK' | 'CASH' | 'OTHER';
      /** Format: date */
      readonly effectiveFrom?: string | null;
      /** Format: date */
      readonly effectiveTo?: string | null;
      /** @enum {string|null} */
      readonly frequency?: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | null;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly kind: 'BALANCE' | 'CONTRIBUTION';
      readonly money: components['schemas']['Money'];
      readonly name?: string | null;
      readonly notes?: string | null;
      /** Format: uuid */
      readonly originImpactId?: string | null;
      /** Format: date */
      readonly valuationDate?: string | null;
    };
    readonly SavingPositionInput: {
      /** @enum {string} */
      readonly category: 'EMERGENCY_RESERVE' | 'ETF' | 'STOCK' | 'CASH' | 'OTHER';
      /**
       * Format: date
       * @description CONTRIBUTION only
       */
      readonly effectiveFrom?: string | null;
      /**
       * Format: date
       * @description CONTRIBUTION only
       */
      readonly effectiveTo?: string | null;
      /**
       * @description CONTRIBUTION only
       * @enum {string|null}
       */
      readonly frequency?: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | null;
      /**
       * Format: uuid
       * @description Omit to add a new item
       */
      readonly id?: string | null;
      /** @enum {string} */
      readonly kind: 'BALANCE' | 'CONTRIBUTION';
      readonly money: components['schemas']['Money'];
      /** @example World ETF */
      readonly name?: string | null;
      readonly notes?: string | null;
      /**
       * Format: date
       * @description BALANCE only
       */
      readonly valuationDate?: string | null;
    };
    readonly Scenario: {
      readonly assumptionNotes?: string | null;
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly id: string;
      /** @description Sorted; deleted impacts drop out */
      readonly impactIds: readonly string[];
      readonly name: string;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly ScenarioRequest: {
      readonly assumptionNotes?: string | null;
      /** @description The selected goal impacts (default none) */
      readonly impactIds?: readonly string[] | null;
      /** @example Move to Munich */
      readonly name: string;
    };
    readonly ScheduleItem: {
      /**
       * Format: date
       * @example 2027-03-01
       */
      readonly date: string;
      readonly money: components['schemas']['Money'];
    };
    readonly SecondaryArea: {
      /** @enum {string} */
      readonly areaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 0.3
       */
      readonly weight: string | null;
    };
    readonly Timeline: {
      readonly items: readonly components['schemas']['TimelineItem'][];
    };
    readonly TimelineItem: {
      /** @enum {string} */
      readonly areaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      readonly date: components['schemas']['PlannedDate'] | null;
      /** Format: uuid */
      readonly goalId: string;
      readonly goalTitle: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      /** @enum {string|null} */
      readonly nodeType: 'MILESTONE' | 'CHECKPOINT' | 'TASK' | null;
      /** Format: uuid */
      readonly parentId: string | null;
      readonly progress: components['schemas']['Progress'] | null;
      /**
       * @description GoalStatus for goal items, NodeStatus for node items
       * @enum {string}
       */
      readonly status:
        | 'DRAFT'
        | 'ACTIVE'
        | 'PAUSED'
        | 'ARCHIVED'
        | 'NOT_STARTED'
        | 'IN_PROGRESS'
        | 'COMPLETED'
        | 'SKIPPED'
        | 'CANCELLED';
      readonly title: string;
    };
    readonly UnlockConditionRequest: {
      /** @enum {string} */
      readonly unlockCondition: 'ALL' | 'ANY';
    };
    readonly UpcomingDeadline: {
      readonly dueDate: components['schemas']['PlannedDate'];
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly nodeId: string;
      readonly title: string;
    };
    readonly Weight: {
      /** @enum {string} */
      readonly unit: 'KG' | 'LB';
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 72.5
       */
      readonly value: string;
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
  readonly getCapacityAvailability: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['CapacityAvailability'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly replaceCapacityAvailability: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['CapacityAvailabilityRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['CapacityAvailability'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly listCapacityCommitments: {
    readonly parameters: {
      readonly query?: {
        readonly page?: number;
        readonly size?: number;
        readonly sort?: readonly string[];
      };
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['PageResponseCapacityCommitment'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly createCapacityCommitment: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['CapacityCommitmentCreateRequest'];
      };
    };
    readonly responses: {
      /** @description Created */
      readonly 201: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['CapacityCommitment'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getCapacityCommitment: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly commitmentId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['CapacityCommitment'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteCapacityCommitment: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly commitmentId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly patchCapacityCommitment: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly commitmentId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['CapacityCommitmentPatch'];
        readonly 'application/merge-patch+json': components['schemas']['CapacityCommitmentPatch'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['CapacityCommitment'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getCapacityPlan: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['CapacityTimePlan'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly replaceCapacityPlan: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['CapacityTimePlanRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['CapacityTimePlan'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getCapacitySummary: {
    readonly parameters: {
      readonly query?: {
        /** @description First day of the week (the client's week start); default the Monday of the current ISO week (UTC) */
        readonly weekOf?: string;
      };
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['CapacitySummary'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getConnections: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': readonly components['schemas']['GoalConnection'][];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getDashboard: {
    readonly parameters: {
      readonly query?: {
        /** @description Deadline horizon in days, 1–365 */
        readonly horizonDays?: number;
      };
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Dashboard'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getFinancialBaseline: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FinancialBaseline'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly replaceFinancialBaseline: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FinancialBaselineRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FinancialBaseline'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly listGoalImpacts: {
    readonly parameters: {
      readonly query?: {
        readonly goalId?: string;
        readonly state?: readonly ('PLANNED' | 'SCENARIO' | 'COMMITTED' | 'REALIZED')[];
        readonly category?: readonly (
          | 'INCOME'
          | 'EXPENSE'
          | 'SAVINGS'
          | 'ASSET'
          | 'LIABILITY'
          | 'DEBT_SERVICE'
          | 'ONE_TIME_COST'
        )[];
        readonly page?: number;
        readonly size?: number;
        readonly sort?: readonly string[];
      };
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['PageResponseGoalImpact'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly createGoalImpact: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'Idempotency-Key'?: string;
      };
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['GoalImpactCreateRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalImpact'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getGoalImpact: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly impactId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalImpact'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteGoalImpact: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly impactId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly patchGoalImpact: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly impactId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['GoalImpactPatch'];
        readonly 'application/merge-patch+json': components['schemas']['GoalImpactPatch'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalImpact'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly realizeGoalImpact: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
        readonly 'Idempotency-Key'?: string;
      };
      readonly path: {
        readonly impactId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: {
      readonly content: {
        readonly 'application/json': components['schemas']['RealizeImpactRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalImpact'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly listProjectionSnapshots: {
    readonly parameters: {
      readonly query?: {
        readonly scenarioId?: string;
        readonly page?: number;
        readonly size?: number;
      };
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['PageResponseProjectionSnapshot'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly createProjectionSnapshot: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['ProjectionSnapshotRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['ProjectionSnapshot'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getProjectionSnapshot: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly snapshotId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['ProjectionSnapshot'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteProjectionSnapshot: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly snapshotId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getProjection: {
    readonly parameters: {
      readonly query?: {
        readonly scenarioId?: string;
        /**
         * @description First month, YYYY-MM (default: the current month)
         * @example 2027-01
         */
        readonly from?: string;
        /** @description 1 to 120, default 12 */
        readonly months?: number;
      };
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Projection'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly listScenarios: {
    readonly parameters: {
      readonly query?: {
        readonly page?: number;
        readonly size?: number;
        readonly sort?: readonly string[];
      };
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['PageResponseScenario'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly createScenario: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['ScenarioRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Scenario'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getScenario: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly scenarioId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Scenario'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly replaceScenario: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly scenarioId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['ScenarioRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Scenario'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteScenario: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly scenarioId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly listGoals: {
    readonly parameters: {
      readonly query?: {
        readonly status?: readonly ('DRAFT' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'ARCHIVED')[];
        readonly area?:
          'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
        readonly q?: string;
        readonly targetFrom?: string;
        readonly targetTo?: string;
        readonly page?: number;
        readonly size?: number;
        readonly sort?: readonly string[];
      };
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['PageResponseGoalSummary'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly createGoal: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'Idempotency-Key'?: string;
      };
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['GoalCreateRequest'];
      };
    };
    readonly responses: {
      /** @description Created */
      readonly 201: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Goal'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getGoal: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Goal'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteGoal: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly patchGoal: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['GoalPatch'];
        readonly 'application/merge-patch+json': components['schemas']['GoalPatch'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Goal'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly archiveGoal: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Goal'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly listGoalDependencies: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': readonly components['schemas']['GoalDependency'][];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly addGoalDependency: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['DependencyRequest'];
      };
    };
    readonly responses: {
      /** @description Created */
      readonly 201: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalDependency'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly removeGoalDependency: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
        readonly dependencyId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getGoalHistory: {
    readonly parameters: {
      readonly query?: {
        readonly page?: number;
        readonly size?: number;
      };
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['PageResponseGoalChange'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly listGoalLinks: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': readonly components['schemas']['GoalLink'][];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly createGoalLink: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['GoalLinkRequest'];
      };
    };
    readonly responses: {
      /** @description Created */
      readonly 201: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalLink'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteGoalLink: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly linkId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly createGoalNode: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['NodeCreateRequest'];
      };
    };
    readonly responses: {
      /** @description Created */
      readonly 201: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNode'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getGoalNode: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNode'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteGoalNode: {
    readonly parameters: {
      readonly query?: {
        readonly cascade?: boolean;
      };
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly patchGoalNode: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['NodePatch'];
        readonly 'application/merge-patch+json': components['schemas']['NodePatch'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNode'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly completeGoalNode: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
        readonly 'Idempotency-Key'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNode'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly overrideGoalNodeLock: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['LockOverrideRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNode'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly revokeGoalNodeLockOverride: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNode'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly reopenGoalNode: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNode'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly putGoalNodeReward: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['RewardRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['RewardResponse'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteGoalNodeReward: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly redeemGoalNodeReward: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['RewardResponse'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getGoalNodeFocus: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['NodeFocus'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly setGoalNodeUnlockCondition: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly nodeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['UnlockConditionRequest'];
        readonly 'application/merge-patch+json': components['schemas']['UnlockConditionRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNode'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly listGoalNotes: {
    readonly parameters: {
      readonly query?: {
        readonly nodeId?: string;
        readonly page?: number;
        readonly size?: number;
        readonly sort?: readonly string[];
      };
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['PageResponseGoalNote'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly createGoalNote: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['NoteCreateRequest'];
      };
    };
    readonly responses: {
      /** @description Created */
      readonly 201: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNote'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getGoalNote: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
        readonly noteId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNote'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteGoalNote: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly noteId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly patchGoalNote: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
        readonly noteId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['NotePatch'];
        readonly 'application/merge-patch+json': components['schemas']['NotePatch'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalNote'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getGoalProgress: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['ProgressExplanation'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly restoreGoal: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Goal'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly putGoalReward: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['RewardRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['RewardResponse'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly deleteGoalReward: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description No Content */
      readonly 204: {
        headers: {
          readonly [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly redeemGoalReward: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['RewardResponse'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getGoalTree: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly goalId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['GoalTree'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly listIkigaiAreas: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': readonly components['schemas']['IkigaiArea'][];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly patchIkigaiArea: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly areaKey:
          'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['IkigaiAreaPatch'];
        readonly 'application/merge-patch+json': components['schemas']['IkigaiAreaPatch'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['IkigaiArea'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getOnboarding: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Onboarding'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly completeOnboarding: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Onboarding'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly reopenOnboarding: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Onboarding'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly saveOnboardingStep: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly stepKey: 'areas' | 'preferences' | 'personal-context' | 'financial-baseline';
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['OnboardingStepRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Onboarding'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Resource not found */
      readonly 404: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getProfile: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['ProfileResponse'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly replaceProfile: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['ProfileRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['ProfileResponse'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Conflict with the current state */
      readonly 409: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Stale If-Match (VERSION_CONFLICT); the current ETag is returned */
      readonly 412: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Business rule violated */
      readonly 422: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Missing If-Match (PRECONDITION_REQUIRED) */
      readonly 428: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getRewardOverview: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['RewardOverview'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
  readonly getTimeline: {
    readonly parameters: {
      readonly query?: {
        readonly from?: string;
        readonly to?: string;
        readonly goalId?: string;
        readonly nodeType?: 'MILESTONE' | 'CHECKPOINT' | 'TASK';
      };
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody?: never;
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Timeline'];
        };
      };
      /** @description Malformed request or validation failed */
      readonly 400: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Authentication required */
      readonly 401: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
      /** @description Unexpected error (INTERNAL_ERROR, with traceId) */
      readonly 500: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/problem+json': components['schemas']['Problem'];
        };
      };
    };
  };
}
