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
  readonly '/api/v1/career/learning-items': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's learning items (default sort: createdAt) */
    readonly get: operations['listLearningItems'];
    readonly put?: never;
    /** Add a book, course, certification, practice project or other learning item */
    readonly post: operations['createLearningItem'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/career/learning-items/{itemId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A learning item */
    readonly get: operations['getLearningItem'];
    /** Replace a learning item */
    readonly put: operations['replaceLearningItem'];
    readonly post?: never;
    /** Delete a learning item */
    readonly delete: operations['deleteLearningItem'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/career/profile': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /**
     * The owner's current and target role
     * @description Empty with ETag "0" before the first write.
     */
    readonly get: operations['getCareerProfile'];
    /**
     * Replace the career profile
     * @description Requires If-Match; "0" before the first write.
     */
    readonly put: operations['replaceCareerProfile'];
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/career/skills': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's skills (default sort: name) */
    readonly get: operations['listSkills'];
    readonly put?: never;
    /** Track a skill with an optional target level */
    readonly post: operations['createSkill'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/career/skills/{skillId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A skill with its current level and assessment history */
    readonly get: operations['getSkill'];
    /** Replace a skill; its assessments stay */
    readonly put: operations['replaceSkill'];
    readonly post?: never;
    /** Delete a skill with its assessments; learning items lose the link */
    readonly delete: operations['deleteSkill'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/career/skills/{skillId}/assessments': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /**
     * Record a dated self-assessment (1-5)
     * @description Returns the skill with its new current level and ETag.
     */
    readonly post: operations['assessSkill'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/career/skills/{skillId}/assessments/{assessmentId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    readonly post?: never;
    /**
     * Remove a self-assessment
     * @description Requires the skill's If-Match.
     */
    readonly delete: operations['deleteSkillAssessment'];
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
  readonly '/api/v1/exports/calendar': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Key deadlines per month for the calendar PDF (§14.2); 12 months from the current month by default, at most 60 */
    readonly get: operations['getCalendarExport'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/exports/roadmap': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Presentation-ready roadmap data for the wallpaper and printable roadmap (§14.1); notes, financial impacts and rewards only on request */
    readonly get: operations['getRoadmapExport'];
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
  readonly '/api/v1/fitness/metrics': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's fitness metrics (default sort: name) */
    readonly get: operations['listFitnessMetrics'];
    readonly put?: never;
    /** Track a metric with a unit, direction and target */
    readonly post: operations['createFitnessMetric'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/fitness/metrics/{fitnessMetricId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A metric with its derived progress */
    readonly get: operations['getFitnessMetric'];
    /**
     * Replace a metric; its entries stay
     * @description The unit cannot change once the metric has entries.
     */
    readonly put: operations['replaceFitnessMetric'];
    readonly post?: never;
    /** Delete a metric with its entries */
    readonly delete: operations['deleteFitnessMetric'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/fitness/metrics/{fitnessMetricId}/entries': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A metric's entries (default sort: measuredOn desc, createdAt desc) */
    readonly get: operations['listFitnessMetricEntries'];
    readonly put?: never;
    /**
     * Record a dated value in the metric's unit
     * @description Returns the metric with its new progress and ETag. At most 1000 entries per metric.
     */
    readonly post: operations['addFitnessMetricEntry'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/fitness/metrics/{fitnessMetricId}/entries/{metricEntryId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    readonly post?: never;
    /**
     * Remove an entry
     * @description Requires the metric's If-Match.
     */
    readonly delete: operations['deleteFitnessMetricEntry'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/fitness/products': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's product notes (default sort: name) */
    readonly get: operations['listFitnessProductNotes'];
    readonly put?: never;
    /** Note a supplement, equipment or nutrition product (cost is information only) */
    readonly post: operations['createFitnessProductNote'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/fitness/products/{productNoteId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A product note */
    readonly get: operations['getFitnessProductNote'];
    /** Replace a product note */
    readonly put: operations['replaceFitnessProductNote'];
    readonly post?: never;
    /** Delete a product note */
    readonly delete: operations['deleteFitnessProductNote'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/fitness/profile': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /**
     * The owner's training cadence, rest days and fitness goal
     * @description Empty with ETag "0" before the first write.
     */
    readonly get: operations['getFitnessProfile'];
    /**
     * Replace the fitness profile
     * @description Requires If-Match; "0" before the first write.
     */
    readonly put: operations['replaceFitnessProfile'];
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/fitness/sessions': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's training sessions (default sort: occurredOn desc, createdAt desc) */
    readonly get: operations['listFitnessTrainingSessions'];
    readonly put?: never;
    /** Log a training session */
    readonly post: operations['createFitnessTrainingSession'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/fitness/sessions/{trainingSessionId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A training session */
    readonly get: operations['getFitnessTrainingSession'];
    /** Replace a training session */
    readonly put: operations['replaceFitnessTrainingSession'];
    readonly post?: never;
    /** Delete a training session */
    readonly delete: operations['deleteFitnessTrainingSession'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/fitness/week': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /**
     * Sessions and minutes of an ISO week against the cadence target, with planned time and conflicts
     * @description weekOf is any day of the week (default: today in UTC); the week runs Monday to Sunday.
     */
    readonly get: operations['getFitnessWeek'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/freelance/profile': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /**
     * The owner's side-business target income and desired projects
     * @description Empty with ETag "0" before the first write.
     */
    readonly get: operations['getFreelanceProfile'];
    /**
     * Replace the freelance profile
     * @description Requires If-Match; "0" before the first write.
     */
    readonly put: operations['replaceFreelanceProfile'];
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/freelance/projects': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's side-business projects (default sort: stage in pipeline order, then name) */
    readonly get: operations['listFreelanceProjects'];
    readonly put?: never;
    /** Add a project to the side-business pipeline */
    readonly post: operations['createFreelanceProject'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/freelance/projects/{freelanceProjectId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A side-business project */
    readonly get: operations['getFreelanceProject'];
    /** Replace a project */
    readonly put: operations['replaceFreelanceProject'];
    readonly post?: never;
    /** Delete a project with its time entries */
    readonly delete: operations['deleteFreelanceProject'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/freelance/projects/{freelanceProjectId}/time-entries': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Time logged on a project (default sort: occurredOn descending) */
    readonly get: operations['listFreelanceTimeEntries'];
    readonly put?: never;
    /** Log time on a project that is not lost */
    readonly post: operations['createFreelanceTimeEntry'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/freelance/projects/{freelanceProjectId}/time-entries/{timeEntryId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A time entry */
    readonly get: operations['getFreelanceTimeEntry'];
    /** Replace a time entry */
    readonly put: operations['replaceFreelanceTimeEntry'];
    readonly post?: never;
    /** Delete a time entry */
    readonly delete: operations['deleteFreelanceTimeEntry'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/freelance/summary': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /**
     * The side business in a period: target, pipeline, time and income (default: the current month)
     * @description Income comes from finance INCOME goal impacts only (linked to a project, or of the profile's goal and unassigned), each listed once and split into expected and realised; monthly totals per currency. The estimated project value is never part of it.
     */
    readonly get: operations['getFreelanceSummary'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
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
  readonly '/api/v1/hobbies': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's hobbies (default sort: priority, then name) */
    readonly get: operations['listHobbies'];
    readonly put?: never;
    /** Track a hobby with priority, status, desired outcome, target level and cadence */
    readonly post: operations['createHobby'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/hobbies/week': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /**
     * Practice of the active hobbies in a week against their cadence and the capacity plan of their goal
     * @description Read only: nothing is written or rescheduled.
     */
    readonly get: operations['getHobbyWeek'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/hobbies/{hobbyId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A hobby */
    readonly get: operations['getHobby'];
    /** Replace a hobby; its assessments and sessions stay */
    readonly put: operations['replaceHobby'];
    readonly post?: never;
    /** Delete a hobby with its assessments and practice sessions */
    readonly delete: operations['deleteHobby'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/hobbies/{hobbyId}/assessments': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    /**
     * Record a dated self-assessment of the level (1-5)
     * @description Returns the hobby with its new current level and ETag.
     */
    readonly post: operations['assessHobby'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/hobbies/{hobbyId}/assessments/{hobbyAssessmentId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly get?: never;
    readonly put?: never;
    readonly post?: never;
    /**
     * Remove a self-assessment
     * @description Requires the hobby's If-Match.
     */
    readonly delete: operations['deleteHobbyAssessment'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/hobbies/{hobbyId}/sessions': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The practice sessions of a hobby (default sort: occurredOn, newest first) */
    readonly get: operations['listHobbyPracticeSessions'];
    readonly put?: never;
    /**
     * Log a practice session (actual minutes on a day)
     * @description Only an ACTIVE or PAUSED hobby takes new sessions (422).
     */
    readonly post: operations['createHobbyPracticeSession'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/hobbies/{hobbyId}/sessions/{practiceSessionId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A practice session */
    readonly get: operations['getHobbyPracticeSession'];
    /** Replace a practice session */
    readonly put: operations['replaceHobbyPracticeSession'];
    readonly post?: never;
    /** Delete a practice session */
    readonly delete: operations['deleteHobbyPracticeSession'];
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
  readonly '/api/v1/me': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The signed-in user: display name from the identity provider */
    readonly get: operations['getMe'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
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
  readonly '/api/v1/property/candidates': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's candidate properties (default sort: updatedAt desc) */
    readonly get: operations['listPropertyCandidates'];
    readonly put?: never;
    /** Add a candidate property with the owner's own assumptions */
    readonly post: operations['createPropertyCandidate'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/property/candidates/{propertyCandidateId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A candidate property */
    readonly get: operations['getPropertyCandidate'];
    /** Replace a candidate property */
    readonly put: operations['replacePropertyCandidate'];
    readonly post?: never;
    /** Delete a candidate property */
    readonly delete: operations['deletePropertyCandidate'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/property/candidates/{propertyCandidateId}/evaluation': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /**
     * A transparent, deterministic evaluation of the owner's assumptions (not advice, no tax)
     * @description Uses financingOptionId, or by default the selected option, or none. Creates no finance data.
     */
    readonly get: operations['evaluatePropertyCandidate'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/relationship/living-plans': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's living plans (default sort: updatedAt desc) */
    readonly get: operations['listRelationshipLivingPlans'];
    readonly put?: never;
    /** Plan a change of living arrangement with its requirements */
    readonly post: operations['createRelationshipLivingPlan'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/relationship/living-plans/{livingPlanId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A living plan with its requirements */
    readonly get: operations['getRelationshipLivingPlan'];
    /** Replace a living plan and all its requirements */
    readonly put: operations['replaceRelationshipLivingPlan'];
    readonly post?: never;
    /** Delete a living plan and its requirements */
    readonly delete: operations['deleteRelationshipLivingPlan'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/relationship/living-plans/{livingPlanId}/impacts': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The finance impacts of the plan's goal, read only (empty without a goal) */
    readonly get: operations['listRelationshipLivingPlanImpacts'];
    readonly put?: never;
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
  readonly '/api/v1/trading/journal': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's trading journal (default sort: occurredOn desc; from/to inclusive) */
    readonly get: operations['listTradingJournalEntries'];
    readonly put?: never;
    /** Add a study note, reflection or rule change */
    readonly post: operations['createTradingJournalEntry'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/trading/journal/{journalEntryId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A journal entry */
    readonly get: operations['getTradingJournalEntry'];
    /** Replace a journal entry */
    readonly put: operations['replaceTradingJournalEntry'];
    readonly post?: never;
    /** Delete a journal entry */
    readonly delete: operations['deleteTradingJournalEntry'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/trading/risk-reviews': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's risk reviews (default sort: reviewedOn desc) */
    readonly get: operations['listTradingRiskReviews'];
    readonly put?: never;
    /** Record a review of the owner's own risk rules */
    readonly post: operations['createTradingRiskReview'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/trading/risk-reviews/{riskReviewId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A risk review */
    readonly get: operations['getTradingRiskReview'];
    /** Replace a risk review */
    readonly put: operations['replaceTradingRiskReview'];
    readonly post?: never;
    /** Delete a risk review */
    readonly delete: operations['deleteTradingRiskReview'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/trading/topics': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's trading topics (default sort: area, name) */
    readonly get: operations['listTradingTopics'];
    readonly put?: never;
    /** Add a trading topic to study */
    readonly post: operations['createTradingTopic'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/trading/topics/{tradingTopicId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A trading topic */
    readonly get: operations['getTradingTopic'];
    /** Replace a trading topic */
    readonly put: operations['replaceTradingTopic'];
    readonly post?: never;
    /** Delete a trading topic; its journal entries and trades stay without the topic */
    readonly delete: operations['deleteTradingTopic'];
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/trading/trades': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** The owner's trade log (default sort: openedOn desc; from/to apply to openedOn, inclusive) */
    readonly get: operations['listTradingPaperTrades'];
    readonly put?: never;
    /** Log a paper trade, or a real trade written down for review */
    readonly post: operations['createTradingPaperTrade'];
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/trading/trades/summary': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** Deterministic summary per currency (mode defaults to PAPER; from/to apply to openedOn); a learning record, not advice */
    readonly get: operations['getTradingTradeSummary'];
    readonly put?: never;
    readonly post?: never;
    readonly delete?: never;
    readonly options?: never;
    readonly head?: never;
    readonly patch?: never;
    readonly trace?: never;
  };
  readonly '/api/v1/trading/trades/{paperTradeId}': {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    /** A logged trade with its derived result */
    readonly get: operations['getTradingPaperTrade'];
    /** Replace a logged trade */
    readonly put: operations['replaceTradingPaperTrade'];
    readonly post?: never;
    /** Delete a logged trade */
    readonly delete: operations['deleteTradingPaperTrade'];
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
    readonly CalendarExport: {
      readonly context: components['schemas']['ExportContext'];
      /**
       * Format: date
       * @description The included date range
       */
      readonly from: string;
      readonly includeRewards: boolean;
      /** @description Every month of the range in order, also months without deadlines (one page each) */
      readonly months: readonly components['schemas']['CalendarExportMonth'][];
      readonly nodeTypes: readonly ('MILESTONE' | 'CHECKPOINT' | 'TASK')[];
      /** Format: date */
      readonly to: string;
    };
    readonly CalendarExportEntry: {
      /**
       * @description The goal's primary Life Dimension
       * @enum {string}
       */
      readonly areaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      readonly date: components['schemas']['PlannedDate'];
      /**
       * Format: int32
       * @description Day of the month for DAY and APPROXIMATE dates; null for month-level entries
       * @example 14
       */
      readonly day: number | null;
      /** Format: uuid */
      readonly goalId: string;
      readonly goalTitle: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      /** @enum {string|null} */
      readonly nodeType: 'MILESTONE' | 'CHECKPOINT' | 'TASK' | null;
      /** @description null unless includeRewards, or without a reward */
      readonly reward: components['schemas']['GoalReward'] | null;
      /**
       * @description GoalStatus for goal targets, NodeStatus for nodes
       * @enum {string}
       */
      readonly status:
        'DRAFT' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'ARCHIVED' | 'NOT_STARTED' | 'IN_PROGRESS';
      readonly title: string;
    };
    readonly CalendarExportMonth: {
      /** @description Day entries by day, then month-level entries; in plan and tree order */
      readonly entries: readonly components['schemas']['CalendarExportEntry'][];
      /** @example 2027-03 */
      readonly month: string;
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
    readonly CareerProfile: {
      readonly currentRole: string | null;
      /** Format: uuid */
      readonly goalId: string | null;
      readonly notes: string | null;
      readonly targetRole: string | null;
      /** Format: int64 */
      readonly version: number;
    };
    readonly CareerProfileRequest: {
      /** @example Backend developer */
      readonly currentRole?: string | null;
      /**
       * Format: uuid
       * @description The goal that plans the transition
       */
      readonly goalId?: string | null;
      readonly notes?: string | null;
      /** @example Solution architect */
      readonly targetRole?: string | null;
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
    readonly ExportArea: {
      /** @example area-career */
      readonly colorToken: string;
      /** @enum {string} */
      readonly key: 'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      /** @example Career / Profession */
      readonly label: string;
    };
    readonly ExportContext: {
      /** @description The Life Dimensions of the exported goals in the owner's display order, for the legend */
      readonly areas: readonly components['schemas']['ExportArea'][];
      /** Format: date-time */
      readonly generatedAt: string;
      /** @example de-DE */
      readonly locale: string;
      /**
       * @description The owner's theme, the default export theme
       * @enum {string}
       */
      readonly theme: 'SYSTEM' | 'LIGHT' | 'DARK';
      /** @example Europe/Berlin */
      readonly timezone: string;
      /**
       * Format: date
       * @description Today in the owner's timezone
       */
      readonly today: string;
      /** @enum {string} */
      readonly weekStart:
        'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
    };
    readonly ExportDateSpan: {
      /** Format: date */
      readonly from: string;
      /** Format: date */
      readonly to: string;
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
    /** @description A value in the metric's unit. Entered values are never negative; a change or the remainder to a target can be. */
    readonly FitnessMeasuredValue: {
      readonly unit: components['schemas']['FitnessUnit'];
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 72.5
       */
      readonly value: string;
    };
    readonly FitnessMetric: {
      /** @description latest - first; null without entries */
      readonly change: components['schemas']['FitnessMeasuredValue'] | null;
      /** Format: date-time */
      readonly createdAt: string;
      /** @enum {string} */
      readonly direction: 'INCREASE' | 'DECREASE' | 'MAINTAIN';
      /** Format: int64 */
      readonly entryCount: number;
      /** @description The earliest entry; null without entries */
      readonly first: components['schemas']['FitnessMetricReading'] | null;
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly kind: 'BODY' | 'STRENGTH' | 'ENDURANCE' | 'MOBILITY' | 'OTHER';
      /** @description The most recent entry; null without entries */
      readonly latest: components['schemas']['FitnessMetricReading'] | null;
      readonly name: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      /** @description target - latest (sign as is); null without a target or entries */
      readonly remainingToTarget: components['schemas']['FitnessMeasuredValue'] | null;
      readonly target: components['schemas']['FitnessMeasuredValue'] | null;
      /** Format: date */
      readonly targetDate: string | null;
      /** @description INCREASE: latest >= target; DECREASE: latest <= target; null for MAINTAIN, without a target or without entries */
      readonly targetReached: boolean | null;
      readonly unit: components['schemas']['FitnessUnit'];
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly FitnessMetricEntry: {
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly id: string;
      /** Format: date */
      readonly measuredOn: string;
      /** Format: uuid */
      readonly metricId: string;
      readonly note: string | null;
      readonly value: components['schemas']['FitnessMeasuredValue'];
    };
    readonly FitnessMetricEntryRequest: {
      /**
       * Format: date
       * @description Not in the future
       */
      readonly measuredOn: string;
      readonly note?: string;
      /** @example 72.5 */
      readonly value: string;
    };
    readonly FitnessMetricReading: {
      /** Format: date */
      readonly measuredOn: string;
      readonly value: components['schemas']['FitnessMeasuredValue'];
    };
    readonly FitnessMetricRequest: {
      /** @enum {string} */
      readonly direction: 'INCREASE' | 'DECREASE' | 'MAINTAIN';
      /** Format: uuid */
      readonly goalId?: string | null;
      /** @enum {string} */
      readonly kind: 'BODY' | 'STRENGTH' | 'ENDURANCE' | 'MOBILITY' | 'OTHER';
      /** @example Body weight */
      readonly name: string;
      /**
       * Format: uuid
       * @description A node of goalId, e.g. a milestone
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /** Format: date */
      readonly targetDate?: string | null;
      /**
       * @description Target in the metric's unit, as entered (at most 3 decimals)
       * @example 70
       */
      readonly targetValue?: string | null;
      /** @description Cannot change once the metric has entries; values are never converted */
      readonly unit: components['schemas']['FitnessUnit'];
    };
    readonly FitnessProductNote: {
      readonly cost: components['schemas']['Money'] | null;
      /** @enum {string|null} */
      readonly costFrequency: 'ONE_TIME' | 'MONTHLY' | 'YEARLY' | null;
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly kind: 'SUPPLEMENT' | 'EQUIPMENT' | 'NUTRITION' | 'OTHER';
      readonly name: string;
      readonly note: string | null;
      /** @enum {string} */
      readonly status: 'USING' | 'CONSIDERING' | 'STOPPED';
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly FitnessProductNoteRequest: {
      /** @description Cost as entered; information only, never part of finance projections */
      readonly cost?: components['schemas']['Money'] | null;
      /**
       * @description Required with a cost, must be null without one
       * @enum {string|null}
       */
      readonly costFrequency?: 'ONE_TIME' | 'MONTHLY' | 'YEARLY' | null;
      /** @enum {string} */
      readonly kind: 'SUPPLEMENT' | 'EQUIPMENT' | 'NUTRITION' | 'OTHER';
      /** @example Creatine */
      readonly name: string;
      readonly note?: string | null;
      /**
       * @description Defaults to USING
       * @enum {string|null}
       */
      readonly status?: 'USING' | 'CONSIDERING' | 'STOPPED' | null;
    };
    readonly FitnessProfile: {
      /** Format: int32 */
      readonly currentSessionsPerWeek: number | null;
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      readonly restDays: string | null;
      /** Format: int32 */
      readonly selfAssessedStrength: number | null;
      /** Format: int32 */
      readonly targetSessionsPerWeek: number | null;
      /** Format: int64 */
      readonly version: number;
    };
    readonly FitnessProfileRequest: {
      /**
       * Format: int32
       * @description Training sessions per week today, as entered
       */
      readonly currentSessionsPerWeek?: number | null;
      /**
       * Format: uuid
       * @description The goal that plans the fitness journey
       */
      readonly goalId?: string | null;
      /**
       * Format: uuid
       * @description A node of goalId, e.g. a milestone
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /** @example Wednesday and Sunday */
      readonly restDays?: string | null;
      /**
       * Format: int32
       * @description The owner's own judgement: 1 low to 5 high
       */
      readonly selfAssessedStrength?: number | null;
      /**
       * Format: int32
       * @description Cadence target (a count, not time; plan time with a capacity time plan)
       */
      readonly targetSessionsPerWeek?: number | null;
    };
    readonly FitnessTrainingSession: {
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: int32 */
      readonly durationMinutes: number;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly kind: 'STRENGTH' | 'CARDIO' | 'MOBILITY' | 'SPORT' | 'OTHER';
      readonly note: string | null;
      /** Format: date */
      readonly occurredOn: string;
      /** Format: int32 */
      readonly perceivedEffort: number | null;
      readonly title: string;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly FitnessTrainingSessionRequest: {
      /** Format: int32 */
      readonly durationMinutes: number;
      /** @enum {string} */
      readonly kind: 'STRENGTH' | 'CARDIO' | 'MOBILITY' | 'SPORT' | 'OTHER';
      readonly note?: string | null;
      /**
       * Format: date
       * @description Not in the future
       */
      readonly occurredOn: string;
      /**
       * Format: int32
       * @description How hard it felt: 1 very easy to 10 maximal
       */
      readonly perceivedEffort?: number | null;
      /** @example Upper body */
      readonly title: string;
    };
    /** @enum {string} */
    readonly FitnessUnit:
      'KG' | 'LB' | 'CM' | 'IN' | 'PERCENT' | 'REPETITIONS' | 'SECONDS' | 'METERS';
    readonly FitnessWeek: {
      /** @description The week's capacity conflicts, as in GET /capacity/summary */
      readonly capacityConflicts: readonly components['schemas']['CapacitySummaryConflict'][];
      /**
       * Format: uuid
       * @description The profile's goal
       */
      readonly goalId: string | null;
      /**
       * Format: int32
       * @description Minutes per week of the capacity time plans of goalId in effect in the week (0 when there are none or the goal is not active); null without a goal
       */
      readonly plannedMinutes: number | null;
      /**
       * Format: int32
       * @description Training sessions that occurred in the week
       */
      readonly sessionCount: number;
      /**
       * Format: int32
       * @description Their total duration
       */
      readonly sessionMinutes: number;
      /** @description sessionCount >= targetSessionsPerWeek; null without a target */
      readonly targetMet: boolean | null;
      /**
       * Format: int32
       * @description From the profile; null without a target
       */
      readonly targetSessionsPerWeek: number | null;
      /**
       * Format: date
       * @description Sunday
       */
      readonly weekEnd: string;
      /**
       * Format: date
       * @description Monday
       */
      readonly weekStart: string;
    };
    readonly FreelanceProfile: {
      /** Format: int32 */
      readonly desiredProjectCount: number | null;
      readonly desiredProjectTypes: string | null;
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      /** Format: date */
      readonly targetDate: string | null;
      readonly targetMonthlyIncome: components['schemas']['Money'] | null;
      /** Format: int64 */
      readonly version: number;
    };
    readonly FreelanceProfileRequest: {
      /** Format: int32 */
      readonly desiredProjectCount?: number | null;
      /** @example Web apps, architecture consulting */
      readonly desiredProjectTypes?: string | null;
      /**
       * Format: uuid
       * @description The goal that plans the side business
       */
      readonly goalId?: string | null;
      /**
       * Format: uuid
       * @description A node of goalId
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /**
       * Format: date
       * @description When the target income should be reached
       */
      readonly targetDate?: string | null;
      /** @description Target monthly side income as entered; current and expected income live in finance */
      readonly targetMonthlyIncome?: components['schemas']['Money'] | null;
    };
    readonly FreelanceProject: {
      readonly clientLabel: string | null;
      /** Format: date */
      readonly closedOn: string | null;
      /** Format: date-time */
      readonly createdAt: string;
      /** @description Information only */
      readonly estimatedValue: components['schemas']['Money'] | null;
      /** Format: date */
      readonly expectedEnd: string | null;
      /** Format: date */
      readonly expectedStart: string | null;
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly id: string;
      /** @description Derived: the linked finance INCOME goal impacts that still exist */
      readonly incomeImpactIds: readonly string[];
      readonly kind: string | null;
      /**
       * Format: date
       * @description Derived: the latest day with a time entry
       */
      readonly lastWorkedOn: string | null;
      /**
       * Format: int64
       * @description Derived: all minutes logged on the project
       */
      readonly minutesLogged: number;
      readonly name: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      /** @enum {string} */
      readonly stage: 'LEAD' | 'PROPOSED' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'LOST';
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly FreelanceProjectRequest: {
      /**
       * @description Free-text client label; no client data is kept
       * @example Bakery Müller
       */
      readonly clientLabel?: string | null;
      /**
       * Format: date
       * @description Required for COMPLETED and LOST, otherwise null; not in the future
       */
      readonly closedOn?: string | null;
      /** @description Estimated value as entered; information only, never part of income totals or finance */
      readonly estimatedValue?: components['schemas']['Money'] | null;
      /**
       * Format: date
       * @description Not before expectedStart
       */
      readonly expectedEnd?: string | null;
      /** Format: date */
      readonly expectedStart?: string | null;
      /**
       * Format: uuid
       * @description The goal the project belongs to
       */
      readonly goalId?: string | null;
      /** @description The finance INCOME goal impacts the project earns (full replacement; null means none); an impact belongs to at most one project */
      readonly incomeImpactIds?: readonly string[] | null;
      /** @example web app */
      readonly kind?: string | null;
      /** @example Shop relaunch */
      readonly name: string;
      /**
       * Format: uuid
       * @description A node of goalId, e.g. the project milestone
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /**
       * @description Default LEAD
       * @enum {string|null}
       */
      readonly stage?: 'LEAD' | 'PROPOSED' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'LOST' | null;
    };
    readonly FreelanceSummary: {
      /** Format: int64 */
      readonly activeProjectCount: number;
      /** Format: int32 */
      readonly desiredProjectCount: number | null;
      /** @description Per currency: monthly expected income (projects and unassigned) active in the period */
      readonly expectedMonthly: readonly components['schemas']['Money'][];
      /** Format: date */
      readonly from: string;
      /** @description Open projects, and closed ones with time or income in the period; pipeline order, then name */
      readonly projects: readonly components['schemas']['FreelanceSummaryProject'][];
      /** @description Number of projects per stage (every stage, in pipeline order) */
      readonly projectsByStage: {
        readonly [key: string]: number;
      };
      /** @description Per currency: monthly realised income (projects and unassigned) active in the period */
      readonly realisedMonthly: readonly components['schemas']['Money'][];
      /** Format: date */
      readonly targetDate: string | null;
      /** @description The profile's target, as entered */
      readonly targetMonthlyIncome: components['schemas']['Money'] | null;
      /** Format: date */
      readonly to: string;
      /** @description INCOME impacts of the profile's goal that no project links */
      readonly unassignedIncome: readonly components['schemas']['FreelanceSummaryIncome'][];
    };
    readonly FreelanceSummaryIncome: {
      readonly effectiveFrom: components['schemas']['PlannedDate'];
      readonly effectiveTo: components['schemas']['PlannedDate'] | null;
      /** @enum {string} */
      readonly frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | 'CUSTOM';
      /** Format: uuid */
      readonly goalId: string;
      /** Format: uuid */
      readonly impactId: string;
      readonly money: components['schemas']['Money'];
      /** @enum {string} */
      readonly state: 'PLANNED' | 'SCENARIO' | 'COMMITTED' | 'REALIZED';
      readonly title: string;
    };
    readonly FreelanceSummaryProject: {
      /** @description Linked income not yet realised (PLANNED, SCENARIO, COMMITTED) */
      readonly expected: readonly components['schemas']['FreelanceSummaryIncome'][];
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: int64 */
      readonly minutesInPeriod: number;
      readonly name: string;
      /** Format: uuid */
      readonly projectId: string;
      /** @description Linked income already realised (REALIZED) */
      readonly realised: readonly components['schemas']['FreelanceSummaryIncome'][];
      /** @enum {string} */
      readonly stage: 'LEAD' | 'PROPOSED' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'LOST';
    };
    readonly FreelanceTimeEntry: {
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: int32 */
      readonly durationMinutes: number;
      /** Format: uuid */
      readonly id: string;
      readonly note: string | null;
      /** Format: date */
      readonly occurredOn: string;
      /** Format: uuid */
      readonly projectId: string;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly FreelanceTimeEntryRequest: {
      /**
       * Format: int32
       * @example 90
       */
      readonly durationMinutes: number;
      readonly note?: string | null;
      /**
       * Format: date
       * @description Not in the future
       */
      readonly occurredOn: string;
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
    readonly Hobby: {
      /** @description Latest first */
      readonly assessments: readonly components['schemas']['HobbyLevelAssessment'][];
      /** Format: date-time */
      readonly createdAt: string;
      /**
       * Format: int32
       * @description Level of the latest assessment (by date, then entry)
       */
      readonly currentLevel: number | null;
      readonly desiredOutcome: string | null;
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly id: string;
      /** Format: date */
      readonly lastAssessedOn: string | null;
      /**
       * Format: int32
       * @description targetLevel - currentLevel (negative above the target); null unless both are known
       */
      readonly levelGap: number | null;
      readonly name: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      /** Format: int32 */
      readonly priority: number;
      /** @enum {string} */
      readonly status: 'ACTIVE' | 'PAUSED' | 'STOPPED';
      /** Format: int32 */
      readonly targetLevel: number | null;
      /** Format: int32 */
      readonly targetSessionsPerWeek: number | null;
      readonly timeWindows: string | null;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly HobbyLevelAssessment: {
      /** Format: date */
      readonly assessedOn: string;
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly id: string;
      /** Format: int32 */
      readonly level: number;
      readonly note: string | null;
    };
    readonly HobbyLevelAssessmentRequest: {
      /**
       * Format: date
       * @description Not in the future
       * @example 2026-03-01
       */
      readonly assessedOn: string;
      /**
       * Format: int32
       * @description 1 beginner to 5 expert
       */
      readonly level: number;
      readonly note?: string | null;
    };
    readonly HobbyPracticeSession: {
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: int32 */
      readonly durationMinutes: number;
      /** Format: uuid */
      readonly hobbyId: string;
      /** Format: uuid */
      readonly id: string;
      readonly note: string | null;
      /** Format: date */
      readonly occurredOn: string;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly HobbyPracticeSessionRequest: {
      /**
       * Format: int32
       * @example 45
       */
      readonly durationMinutes: number;
      readonly note?: string | null;
      /**
       * Format: date
       * @description Not in the future
       * @example 2026-03-01
       */
      readonly occurredOn: string;
    };
    readonly HobbyRequest: {
      /** @example Play three songs at a friend's party */
      readonly desiredOutcome?: string | null;
      /** Format: uuid */
      readonly goalId?: string | null;
      /** @example Guitar */
      readonly name: string;
      /**
       * Format: uuid
       * @description A node of goalId, e.g. a milestone
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /**
       * Format: int32
       * @description 1 highest to 5 lowest
       */
      readonly priority: number;
      /**
       * @description Default ACTIVE
       * @enum {string|null}
       */
      readonly status?: 'ACTIVE' | 'PAUSED' | 'STOPPED' | null;
      /**
       * Format: int32
       * @description Self-assessed target level: 1 beginner to 5 expert
       */
      readonly targetLevel?: number | null;
      /**
       * Format: int32
       * @description Cadence target as a count; planned time is a capacity time plan on the goal
       */
      readonly targetSessionsPerWeek?: number | null;
      /** @example Weekday evenings */
      readonly timeWindows?: string | null;
    };
    readonly HobbyWeek: {
      /** @description The week's capacity conflict types (week-level, not per hobby or goal) */
      readonly capacityConflicts: readonly (
        'NO_AVAILABILITY' | 'COMMITMENTS_EXCEED_AVAILABILITY' | 'OVER_CAPACITY'
      )[];
      /** @description One per ACTIVE hobby, by priority then name */
      readonly entries: readonly components['schemas']['HobbyWeekEntry'][];
      /**
       * Format: date
       * @description Sunday
       */
      readonly weekEnd: string;
      /**
       * Format: date
       * @description Monday
       */
      readonly weekStart: string;
    };
    readonly HobbyWeekEntry: {
      /** Format: uuid */
      readonly hobbyId: string;
      /** Format: int32 */
      readonly minutesThisWeek: number;
      readonly name: string;
      /**
       * Format: int32
       * @description Minutes per week of the capacity plans of the hobby's goal in this week (goal and node level); null when the hobby has no goal
       */
      readonly plannedMinutes: number | null;
      /** Format: int32 */
      readonly sessionsThisWeek: number;
      /** Format: int32 */
      readonly targetSessionsPerWeek: number | null;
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
    readonly LearningItem: {
      /** Format: date */
      readonly completedOn: string | null;
      readonly cost: components['schemas']['Money'] | null;
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly kind:
        'BOOK' | 'COURSE' | 'ARTICLE' | 'VIDEO' | 'CERTIFICATION' | 'PRACTICE_PROJECT' | 'OTHER';
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      readonly prerequisites: string | null;
      readonly provider: string | null;
      /** @description Sorted */
      readonly skillIds: readonly string[];
      /** @enum {string} */
      readonly status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'DROPPED';
      readonly targetDate: components['schemas']['PlannedDate'] | null;
      readonly title: string;
      /** Format: date-time */
      readonly updatedAt: string;
      readonly url: string | null;
      /** Format: int64 */
      readonly version: number;
    };
    readonly LearningItemRequest: {
      /**
       * Format: date
       * @description Required when status is COMPLETED, otherwise null
       */
      readonly completedOn?: string | null;
      /** @description Estimated cost as entered; information only, add a finance goal impact to plan it */
      readonly cost?: components['schemas']['Money'] | null;
      /** Format: uuid */
      readonly goalId?: string | null;
      /** @enum {string} */
      readonly kind:
        'BOOK' | 'COURSE' | 'ARTICLE' | 'VIDEO' | 'CERTIFICATION' | 'PRACTICE_PROJECT' | 'OTHER';
      /**
       * Format: uuid
       * @description A node of goalId, e.g. the learning milestone
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      readonly prerequisites?: string | null;
      readonly provider?: string | null;
      /** @description The owner's skills the item builds (default none) */
      readonly skillIds?: readonly string[] | null;
      /**
       * @description Default PLANNED
       * @enum {string|null}
       */
      readonly status?: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'DROPPED' | null;
      readonly targetDate?: components['schemas']['PlannedDate'] | null;
      /** @example Designing Data-Intensive Applications */
      readonly title: string;
      /** @description A link the owner entered (http or https) */
      readonly url?: string | null;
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
    readonly Me: {
      readonly displayName: string | null;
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
    readonly PageResponseFitnessMetric: {
      readonly content: readonly components['schemas']['FitnessMetric'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseFitnessMetricEntry: {
      readonly content: readonly components['schemas']['FitnessMetricEntry'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseFitnessProductNote: {
      readonly content: readonly components['schemas']['FitnessProductNote'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseFitnessTrainingSession: {
      readonly content: readonly components['schemas']['FitnessTrainingSession'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseFreelanceProject: {
      readonly content: readonly components['schemas']['FreelanceProject'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseFreelanceTimeEntry: {
      readonly content: readonly components['schemas']['FreelanceTimeEntry'][];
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
    readonly PageResponseHobby: {
      readonly content: readonly components['schemas']['Hobby'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseHobbyPracticeSession: {
      readonly content: readonly components['schemas']['HobbyPracticeSession'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseLearningItem: {
      readonly content: readonly components['schemas']['LearningItem'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseProjectionSnapshot: {
      readonly content: readonly components['schemas']['ProjectionSnapshot'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponsePropertyCandidate: {
      readonly content: readonly components['schemas']['PropertyCandidate'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseRelationshipLivingPlan: {
      readonly content: readonly components['schemas']['RelationshipLivingPlan'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseScenario: {
      readonly content: readonly components['schemas']['Scenario'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseSkill: {
      readonly content: readonly components['schemas']['Skill'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseTradingJournalEntry: {
      readonly content: readonly components['schemas']['TradingJournalEntry'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseTradingPaperTrade: {
      readonly content: readonly components['schemas']['TradingPaperTrade'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseTradingRiskReview: {
      readonly content: readonly components['schemas']['TradingRiskReview'][];
      readonly page: components['schemas']['PageMetadata'];
    };
    readonly PageResponseTradingTopic: {
      readonly content: readonly components['schemas']['TradingTopic'][];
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
    readonly PropertyCandidate: {
      readonly costItems: readonly components['schemas']['PropertyCostItem'][];
      /** Format: date-time */
      readonly createdAt: string;
      readonly currency: string;
      /** Format: date */
      readonly estimateDate: string | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly expectedMonthlyRent: string | null;
      readonly financingOptions: readonly components['schemas']['PropertyFinancingOption'][];
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly id: string;
      readonly listingUrl: string | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly livingAreaSqm: string | null;
      readonly locationLabel: string | null;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly purchasePrice: string | null;
      readonly stage: components['schemas']['PropertyCandidateStage'];
      readonly title: string;
      /** Format: date-time */
      readonly updatedAt: string;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly vacancyPercent: string | null;
      /** Format: int64 */
      readonly version: number;
    };
    readonly PropertyCandidateRequest: {
      /** @description One-time and running costs (default none, at most 50) */
      readonly costItems?: readonly components['schemas']['PropertyCostItemInput'][] | null;
      /**
       * @description ISO 4217 code of every amount of the candidate
       * @example EUR
       */
      readonly currency: string;
      /**
       * Format: date
       * @description The date of these assumptions
       */
      readonly estimateDate?: string | null;
      /**
       * @description Cold rent the owner expects per month, in currency
       * @example 850.00
       */
      readonly expectedMonthlyRent?: string | null;
      /** @description Loans to compare (default none, at most 10, at most one selected) */
      readonly financingOptions?:
        readonly components['schemas']['PropertyFinancingOptionInput'][] | null;
      /** Format: uuid */
      readonly goalId?: string | null;
      /** @description A listing link the owner entered (http or https); never fetched */
      readonly listingUrl?: string | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 62.50
       */
      readonly livingAreaSqm?: string | null;
      /** @example Leipzig, Gohlis */
      readonly locationLabel?: string | null;
      /**
       * Format: uuid
       * @description A node of goalId, e.g. the purchase milestone
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /**
       * @description In currency, at most its minor-unit decimals
       * @example 240000.00
       */
      readonly purchasePrice?: string | null;
      /** @description Default IDEA */
      readonly stage?: components['schemas']['PropertyCandidateStage'] | null;
      /** @example Two-room flat near the park */
      readonly title: string;
      /**
       * @description Share of the year without rent, 0-100
       * @example 4.00
       */
      readonly vacancyPercent?: string | null;
    };
    /** @enum {string} */
    readonly PropertyCandidateStage:
      'IDEA' | 'RESEARCHING' | 'VIEWED' | 'OFFER_MADE' | 'PURCHASED' | 'RENTED_OUT' | 'REJECTED';
    readonly PropertyCostItem: {
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly amount: string;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly kind: 'ONE_TIME' | 'MONTHLY' | 'YEARLY';
      readonly label: string;
    };
    readonly PropertyCostItemInput: {
      /**
       * @description In the candidate's currency
       * @example 13200.00
       */
      readonly amount: string;
      /**
       * Format: uuid
       * @description Omit to add a new item
       */
      readonly id?: string | null;
      /** @enum {string} */
      readonly kind: 'ONE_TIME' | 'MONTHLY' | 'YEARLY';
      /** @example Real estate transfer tax */
      readonly label: string;
    };
    /** @description A transparent evaluation of the owner's own assumptions; not advice, no tax. All money is in currency, rounded half-even to 2 places; a value is null when an input in missingInputs blocks it. */
    readonly PropertyEvaluation: {
      /**
       * @description purchasePrice + one-time costs
       * @example 1250.00
       */
      readonly acquisitionCost: string | null;
      /** @example 1 */
      readonly calculationVersion: string;
      /** Format: uuid */
      readonly candidateId: string;
      readonly currency: string;
      readonly disclaimer: string;
      /**
       * @description expectedMonthlyRent * (1 - vacancyPercent/100)
       * @example 1250.00
       */
      readonly effectiveMonthlyRent: string | null;
      /**
       * @description acquisitionCost - principal (0 without a financing option)
       * @example 1250.00
       */
      readonly equity: string | null;
      /**
       * Format: date
       * @description The date of the owner's assumptions
       */
      readonly estimateDate: string | null;
      /**
       * @description expectedMonthlyRent * 12 / purchasePrice * 100
       * @example 1250.00
       */
      readonly grossYieldPercent: string | null;
      readonly inputs: components['schemas']['PropertyEvaluationInputs'];
      /** @description Inputs that are missing (or a purchasePrice of 0) and block a value: purchasePrice, expectedMonthlyRent, vacancyPercent */
      readonly missingInputs: readonly string[];
      /**
       * @description effectiveMonthlyRent - monthlyOperatingCost - monthlyPayment, before tax
       * @example 1250.00
       */
      readonly monthlyCashFlowBeforeTax: string | null;
      /**
       * @description Monthly costs + yearly costs / 12
       * @example 1250.00
       */
      readonly monthlyOperatingCost: string;
      /**
       * @description Annuity P*r/(1-(1+r)^-n) with r = annual/12/100, P/n when r = 0; interest only P*r; 0 without a financing option
       * @example 1250.00
       */
      readonly monthlyPayment: string;
      /**
       * @description (effectiveMonthlyRent - monthlyOperatingCost) * 12 / acquisitionCost * 100
       * @example 1250.00
       */
      readonly netYieldBeforeFinancingPercent: string | null;
    };
    readonly PropertyEvaluationInputs: {
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly expectedMonthlyRent: string | null;
      /** @description The option used; null for a purchase without financing */
      readonly financingOption: components['schemas']['PropertyFinancingOption'] | null;
      /**
       * @description Sum of the MONTHLY cost items
       * @example 1250.00
       */
      readonly monthlyCosts: string;
      /**
       * @description Sum of the ONE_TIME cost items
       * @example 1250.00
       */
      readonly oneTimeCosts: string;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly purchasePrice: string | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly vacancyPercent: string | null;
      /**
       * @description Sum of the YEARLY cost items
       * @example 1250.00
       */
      readonly yearlyCosts: string;
    };
    readonly PropertyFinancingOption: {
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly annualInterestPercent: string;
      /** Format: uuid */
      readonly id: string;
      readonly label: string;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly principal: string;
      /** @enum {string} */
      readonly repayment: 'ANNUITY' | 'INTEREST_ONLY';
      readonly selected: boolean;
      /** Format: int32 */
      readonly termMonths: number;
    };
    readonly PropertyFinancingOptionInput: {
      /**
       * @description Nominal annual rate in percent, 0-30
       * @example 3.650
       */
      readonly annualInterestPercent: string;
      /**
       * Format: uuid
       * @description Omit to add a new option
       */
      readonly id?: string | null;
      /** @example Bank A, 15 years fixed */
      readonly label: string;
      /**
       * @description In the candidate's currency
       * @example 190000.00
       */
      readonly principal: string;
      /** @enum {string} */
      readonly repayment: 'ANNUITY' | 'INTEREST_ONLY';
      /** @description The option the evaluation uses by default (default false) */
      readonly selected?: boolean | null;
      /**
       * Format: int32
       * @example 360
       */
      readonly termMonths: number;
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
    /** @enum {string} */
    readonly RelationshipArrangement:
      'LIVING_ALONE' | 'WITH_PARTNER' | 'WITH_FAMILY' | 'SHARED_FLAT' | 'OTHER';
    readonly RelationshipLivingPlan: {
      /** Format: date-time */
      readonly createdAt: string;
      readonly currentArrangement: components['schemas']['RelationshipArrangement'];
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly id: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      /** @description In order */
      readonly requirements: readonly components['schemas']['RelationshipRequirement'][];
      /**
       * Format: int32
       * @description Derived: requirements with met = true
       */
      readonly requirementsMet: number;
      /**
       * Format: int32
       * @description Derived: number of requirements
       */
      readonly requirementsTotal: number;
      readonly status: components['schemas']['RelationshipLivingPlanStatus'];
      readonly targetArrangement: components['schemas']['RelationshipArrangement'];
      readonly targetDate: components['schemas']['PlannedDate'] | null;
      readonly title: string;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly RelationshipLivingPlanRequest: {
      readonly currentArrangement: components['schemas']['RelationshipArrangement'];
      /**
       * Format: uuid
       * @description The goal whose nodes carry the steps and whose finance impacts carry the money
       */
      readonly goalId?: string | null;
      /**
       * Format: uuid
       * @description A node of goalId
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /** @description In order; replaces all requirements (default none, at most 50) */
      readonly requirements?: readonly components['schemas']['RelationshipRequirement'][] | null;
      /** @description Default EXPLORING */
      readonly status?: components['schemas']['RelationshipLivingPlanStatus'] | null;
      /** @description Must differ from currentArrangement unless either is OTHER */
      readonly targetArrangement: components['schemas']['RelationshipArrangement'];
      /** @description Precision DAY, MONTH, QUARTER or YEAR */
      readonly targetDate?: components['schemas']['PlannedDate'] | null;
      /** @example Move in together */
      readonly title: string;
    };
    /** @enum {string} */
    readonly RelationshipLivingPlanStatus:
      'EXPLORING' | 'PLANNED' | 'IN_PROGRESS' | 'DONE' | 'DROPPED';
    readonly RelationshipPlanImpact: {
      /** @enum {string} */
      readonly category:
        'INCOME' | 'EXPENSE' | 'SAVINGS' | 'ASSET' | 'LIABILITY' | 'DEBT_SERVICE' | 'ONE_TIME_COST';
      readonly effectiveFrom: components['schemas']['PlannedDate'];
      readonly effectiveTo: components['schemas']['PlannedDate'] | null;
      /** @enum {string} */
      readonly frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | 'CUSTOM';
      /** Format: uuid */
      readonly impactId: string;
      readonly money: components['schemas']['Money'];
      /** @description The owner's notes and assumptions */
      readonly notes: string | null;
      /** @enum {string} */
      readonly state: 'PLANNED' | 'SCENARIO' | 'COMMITTED' | 'REALIZED';
      readonly title: string;
    };
    readonly RelationshipRequirement: {
      readonly category: components['schemas']['RelationshipRequirementCategory'];
      /** @description Ticked off by the owner; default false, always set in responses */
      readonly met?: boolean;
      /** @example Flat with two rooms */
      readonly text: string;
    };
    /** @enum {string} */
    readonly RelationshipRequirementCategory:
      'HOUSING' | 'FINANCIAL' | 'PRACTICAL' | 'AGREEMENT' | 'OTHER';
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
    readonly RoadmapExport: {
      readonly context: components['schemas']['ExportContext'];
      /** @description The earliest and latest day of the exported goal and node dates, for the time axis; null if nothing is dated */
      readonly dateSpan: components['schemas']['ExportDateSpan'] | null;
      /**
       * @description OVERVIEW: goals only; KEY_MILESTONES: goals and Waypoints (MILESTONE, CHECKPOINT); DETAILED: every node
       * @enum {string}
       */
      readonly detailLevel: 'OVERVIEW' | 'KEY_MILESTONES' | 'DETAILED';
      /**
       * Format: date
       * @description As requested
       */
      readonly from: string | null;
      readonly goals: readonly components['schemas']['RoadmapExportGoal'][];
      readonly includeFinancialImpacts: boolean;
      readonly includeNotes: boolean;
      readonly includeRewards: boolean;
      /**
       * Format: date
       * @description As requested
       */
      readonly to: string | null;
    };
    readonly RoadmapExportGoal: {
      /** @description null unless includeFinancialImpacts; by effective date. Their notes are null unless includeNotes */
      readonly financialImpacts: readonly components['schemas']['ConnectionImpact'][] | null;
      /** Format: uuid */
      readonly id: string;
      /** @description In tree order */
      readonly nodes: readonly components['schemas']['RoadmapExportNode'][];
      /** @description null unless includeNotes; notes on the goal and its exported nodes, oldest first */
      readonly notes: readonly components['schemas']['RoadmapExportNote'][] | null;
      /**
       * Format: int32
       * @description Nodes left out by the detail level, the date range or because they are CANCELLED or SKIPPED; for page-fit hints
       */
      readonly omittedNodeCount: number;
      /** @enum {string} */
      readonly primaryAreaKey:
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY';
      readonly progress: components['schemas']['Progress'];
      /** @description null unless includeRewards, or without a reward */
      readonly reward: components['schemas']['GoalReward'] | null;
      readonly secondaryAreaKeys: readonly (
        'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY'
      )[];
      /** @enum {string} */
      readonly status: 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'ARCHIVED';
      readonly targetDate: components['schemas']['PlannedDate'] | null;
      readonly title: string;
    };
    readonly RoadmapExportNode: {
      /** @enum {string} */
      readonly availability: 'AVAILABLE' | 'LOCKED' | 'OVERRIDDEN';
      /** Format: date-time */
      readonly completedAt: string | null;
      /**
       * Format: int32
       * @description 1 at the top
       */
      readonly depth: number;
      readonly dueDate: components['schemas']['PlannedDate'] | null;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly nodeType: 'MILESTONE' | 'CHECKPOINT' | 'TASK';
      /**
       * Format: uuid
       * @description The nearest exported ancestor; null at the top
       */
      readonly parentId: string | null;
      readonly progress: components['schemas']['Progress'];
      /** @description null unless includeRewards, or without a reward */
      readonly reward: components['schemas']['GoalReward'] | null;
      /** @enum {string} */
      readonly status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'SKIPPED' | 'CANCELLED';
      readonly title: string;
    };
    readonly RoadmapExportNote: {
      readonly body: string;
      /** Format: date-time */
      readonly createdAt: string;
      /** @enum {string} */
      readonly format: 'PLAIN' | 'MARKDOWN';
      /** Format: uuid */
      readonly id: string;
      /** Format: uuid */
      readonly nodeId: string | null;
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
    readonly Skill: {
      /** @description Latest first */
      readonly assessments: readonly components['schemas']['SkillAssessment'][];
      readonly category: string | null;
      /** Format: date-time */
      readonly createdAt: string;
      /**
       * Format: int32
       * @description Level of the latest assessment (by date, then entry)
       */
      readonly currentLevel: number | null;
      /**
       * Format: int32
       * @description max(0, targetLevel - currentLevel); null unless both are known
       */
      readonly gap: number | null;
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly id: string;
      /** Format: date */
      readonly lastAssessedOn: string | null;
      readonly name: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      /** Format: int32 */
      readonly targetLevel: number | null;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly SkillAssessment: {
      /** Format: date */
      readonly assessedOn: string;
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly id: string;
      /** Format: int32 */
      readonly level: number;
      readonly notes: string | null;
    };
    readonly SkillAssessmentRequest: {
      /**
       * Format: date
       * @example 2026-03-01
       */
      readonly assessedOn: string;
      /** Format: int32 */
      readonly level: number;
      readonly notes?: string | null;
    };
    readonly SkillRequest: {
      /** @example Cloud */
      readonly category?: string | null;
      /** Format: uuid */
      readonly goalId?: string | null;
      /** @example Kubernetes */
      readonly name: string;
      /**
       * Format: uuid
       * @description A node of goalId, e.g. the learning milestone
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /**
       * Format: int32
       * @description Self-assessed target level: 1 beginner to 5 expert
       */
      readonly targetLevel?: number | null;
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
    readonly TradingJournalEntry: {
      readonly body: string | null;
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly id: string;
      /** @enum {string} */
      readonly kind: 'STUDY' | 'REFLECTION' | 'RULE_CHANGE' | 'OTHER';
      /** Format: date */
      readonly occurredOn: string;
      /** Format: int32 */
      readonly studyMinutes: number | null;
      readonly title: string;
      /**
       * Format: uuid
       * @description Cleared when the topic is deleted
       */
      readonly tradingTopicId: string | null;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly TradingJournalEntryRequest: {
      readonly body?: string | null;
      /** @enum {string} */
      readonly kind: 'STUDY' | 'REFLECTION' | 'RULE_CHANGE' | 'OTHER';
      /**
       * Format: date
       * @description Not in the future
       */
      readonly occurredOn: string;
      /**
       * Format: int32
       * @description Minutes studied on that day
       */
      readonly studyMinutes?: number | null;
      /** @example Read about position sizing */
      readonly title: string;
      /**
       * Format: uuid
       * @description One of the owner's trading topics
       */
      readonly tradingTopicId?: string | null;
    };
    readonly TradingPaperTrade: {
      /** Format: date */
      readonly closedOn: string | null;
      /** Format: date-time */
      readonly createdAt: string;
      readonly currency: string;
      /** @enum {string} */
      readonly direction: 'LONG' | 'SHORT';
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly entryPrice: string;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly exitPrice: string | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly fees: string | null;
      /** Format: uuid */
      readonly id: string;
      /** @description |entry - stop| x quantity; null without a stop */
      readonly initialRisk: components['schemas']['Money'] | null;
      readonly instrument: string;
      readonly lessons: string | null;
      /** @enum {string} */
      readonly mode: 'PAPER' | 'REAL';
      /** @description closedOn is null */
      readonly open: boolean;
      /** Format: date */
      readonly openedOn: string;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly quantity: string;
      /**
       * @description result / initialRisk, 2 decimals; null while open or without a stop
       * @example 1.07
       */
      readonly rMultiple: string | null;
      readonly rationale: string | null;
      /** @description (exit - entry) x quantity x (+1 LONG / -1 SHORT) - fees; null while open */
      readonly result: components['schemas']['Money'] | null;
      /**
       * @description result / (entry x quantity) x 100, 2 decimals; null while open
       * @example 1.75
       */
      readonly resultPercent: string | null;
      readonly setup: string | null;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly stopPrice: string | null;
      /**
       * Format: uuid
       * @description Cleared when the topic is deleted
       */
      readonly tradingTopicId: string | null;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly TradingPaperTradeRequest: {
      /**
       * Format: date
       * @description Not before openedOn, not in the future; together with exitPrice or not at all
       */
      readonly closedOn?: string | null;
      /** @example EUR */
      readonly currency: string;
      /** @enum {string} */
      readonly direction: 'LONG' | 'SHORT';
      /**
       * @description > 0, at most 6 decimals
       * @example 18250.5
       */
      readonly entryPrice: string;
      /**
       * @description > 0; required iff closedOn is set
       * @example 18410
       */
      readonly exitPrice?: string | null;
      /**
       * @description >= 0 in the trade currency, at most 4 decimals
       * @example 4.50
       */
      readonly fees?: string | null;
      /**
       * @description Free text; never looked up or priced
       * @example DAX
       */
      readonly instrument: string;
      readonly lessons?: string | null;
      /**
       * @description Default PAPER; REAL is a journal record of a real trade only
       * @enum {string|null}
       */
      readonly mode?: 'PAPER' | 'REAL' | null;
      /**
       * Format: date
       * @description Not in the future
       */
      readonly openedOn: string;
      /**
       * @description > 0, at most 6 decimals
       * @example 2
       */
      readonly quantity: string;
      readonly rationale?: string | null;
      readonly setup?: string | null;
      /**
       * @description The owner's stop: below the entry for LONG, above it for SHORT
       * @example 18100
       */
      readonly stopPrice?: string | null;
      /**
       * Format: uuid
       * @description One of the owner's trading topics
       */
      readonly tradingTopicId?: string | null;
    };
    readonly TradingRiskReview: {
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly id: string;
      /**
       * @description Decimal in plain notation, sent as a JSON string
       * @example 1250.00
       */
      readonly maxRiskPerTradePercent: string | null;
      readonly notes: string | null;
      /** Format: date */
      readonly periodFrom: string;
      /** Format: date */
      readonly periodTo: string;
      /** Format: date */
      readonly reviewedOn: string;
      readonly rulesFollowed: boolean;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    readonly TradingRiskReviewRequest: {
      /**
       * @description The owner's own rule for the maximum risk per trade, in percent; never suggested
       * @example 1.5
       */
      readonly maxRiskPerTradePercent?: string | null;
      readonly notes?: string | null;
      /**
       * Format: date
       * @description Not in the future
       */
      readonly periodFrom: string;
      /**
       * Format: date
       * @description Not before periodFrom, not in the future
       */
      readonly periodTo: string;
      /**
       * Format: date
       * @description Not in the future
       */
      readonly reviewedOn: string;
      /** @description Whether the owner followed their own rules in the period */
      readonly rulesFollowed: boolean;
    };
    readonly TradingTopic: {
      readonly area: components['schemas']['TradingTopicArea'];
      /** Format: date-time */
      readonly createdAt: string;
      /** Format: uuid */
      readonly goalId: string | null;
      /** Format: uuid */
      readonly id: string;
      readonly name: string;
      /** Format: uuid */
      readonly nodeId: string | null;
      readonly notes: string | null;
      /** Format: int32 */
      readonly selfAssessedLevel: number | null;
      /** @enum {string} */
      readonly status: 'TO_LEARN' | 'LEARNING' | 'PRACTISING' | 'DONE';
      /**
       * Format: int64
       * @description Sum of studyMinutes of the journal entries linked to the topic
       */
      readonly studyMinutes: number;
      /** Format: date-time */
      readonly updatedAt: string;
      /** Format: int64 */
      readonly version: number;
    };
    /** @enum {string} */
    readonly TradingTopicArea:
      | 'TECHNICAL_ANALYSIS'
      | 'FUNDAMENTAL_ANALYSIS'
      | 'MACRO'
      | 'RISK_MANAGEMENT'
      | 'PSYCHOLOGY'
      | 'ROUTINE_AND_REVIEW'
      | 'OTHER';
    readonly TradingTopicRequest: {
      readonly area: components['schemas']['TradingTopicArea'];
      /** Format: uuid */
      readonly goalId?: string | null;
      /** @example Position sizing */
      readonly name: string;
      /**
       * Format: uuid
       * @description A node of goalId, e.g. the learning milestone
       */
      readonly nodeId?: string | null;
      readonly notes?: string | null;
      /**
       * Format: int32
       * @description The owner's own judgement: 1 beginner to 5 expert
       */
      readonly selfAssessedLevel?: number | null;
      /**
       * @description Default TO_LEARN
       * @enum {string|null}
       */
      readonly status?: 'TO_LEARN' | 'LEARNING' | 'PRACTISING' | 'DONE' | null;
    };
    readonly TradingTradeSummary: {
      /** @description One entry per currency of the selected trades, ordered by currency */
      readonly currencies: readonly components['schemas']['TradingTradeSummaryCurrency'][];
      readonly disclaimer: string;
      /**
       * Format: date
       * @description Earliest openedOn included, as requested
       */
      readonly from: string | null;
      /** @enum {string} */
      readonly mode: 'PAPER' | 'REAL';
      /**
       * Format: date
       * @description Latest openedOn included, as requested
       */
      readonly to: string | null;
    };
    readonly TradingTradeSummaryCurrency: {
      /**
       * @description Mean R-multiple of the closed trades with a stop, 2 decimals; null if none
       * @example 0.85
       */
      readonly averageRMultiple: string | null;
      /** @description totalResult / closedTrades; null without closed trades */
      readonly averageResult: components['schemas']['Money'] | null;
      /** Format: int32 */
      readonly closedTrades: number;
      /** @example EUR */
      readonly currency: string;
      /**
       * Format: int32
       * @description Closed trades with result < 0
       */
      readonly losses: number;
      /** Format: int32 */
      readonly openTrades: number;
      /** @description Sum of the closed trades' results */
      readonly totalResult: components['schemas']['Money'];
      /**
       * @description wins / closedTrades x 100, 2 decimals; null without closed trades
       * @example 60.00
       */
      readonly winRatePercent: string | null;
      /**
       * Format: int32
       * @description Closed trades with result > 0
       */
      readonly wins: number;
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
  readonly listLearningItems: {
    readonly parameters: {
      readonly query?: {
        readonly goalId?: string;
        readonly kind?: readonly (
          'BOOK' | 'COURSE' | 'ARTICLE' | 'VIDEO' | 'CERTIFICATION' | 'PRACTICE_PROJECT' | 'OTHER'
        )[];
        readonly status?: readonly ('PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'DROPPED')[];
        readonly skillId?: string;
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
          readonly 'application/json': components['schemas']['PageResponseLearningItem'];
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
  readonly createLearningItem: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['LearningItemRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['LearningItem'];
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
  readonly getLearningItem: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly itemId: string;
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
          readonly 'application/json': components['schemas']['LearningItem'];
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
  readonly replaceLearningItem: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly itemId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['LearningItemRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['LearningItem'];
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
  readonly deleteLearningItem: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly itemId: string;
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
  readonly getCareerProfile: {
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
          readonly 'application/json': components['schemas']['CareerProfile'];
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
  readonly replaceCareerProfile: {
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
        readonly 'application/json': components['schemas']['CareerProfileRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['CareerProfile'];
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
  readonly listSkills: {
    readonly parameters: {
      readonly query?: {
        readonly goalId?: string;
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
          readonly 'application/json': components['schemas']['PageResponseSkill'];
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
  readonly createSkill: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['SkillRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Skill'];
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
  readonly getSkill: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly skillId: string;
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
          readonly 'application/json': components['schemas']['Skill'];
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
  readonly replaceSkill: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly skillId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['SkillRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Skill'];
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
  readonly deleteSkill: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly skillId: string;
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
  readonly assessSkill: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly skillId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['SkillAssessmentRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Skill'];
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
  readonly deleteSkillAssessment: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly skillId: string;
        readonly assessmentId: string;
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
  readonly getCalendarExport: {
    readonly parameters: {
      readonly query?: {
        /** @description Selected goals, repeatable; also archived ones. Default: every non-archived goal */
        readonly goalId?: readonly string[];
        /** @description Selected Life Dimensions (primary or secondary), repeatable */
        readonly areaKey?: readonly (
          'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY'
        )[];
        readonly from?: string;
        readonly to?: string;
        /** @description Node types besides goal target dates, repeatable. Default: MILESTONE and CHECKPOINT */
        readonly nodeType?: readonly ('MILESTONE' | 'CHECKPOINT' | 'TASK')[];
        readonly includeRewards?: boolean;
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
          readonly 'application/json': components['schemas']['CalendarExport'];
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
  readonly getRoadmapExport: {
    readonly parameters: {
      readonly query?: {
        /** @description Selected goals, repeatable; also archived ones. Default: every non-archived goal */
        readonly goalId?: readonly string[];
        /** @description Selected Life Dimensions (primary or secondary), repeatable */
        readonly areaKey?: readonly (
          'CAREER' | 'FINANCE' | 'HEALTH' | 'LOVE' | 'PASSION' | 'FRIENDSHIP' | 'FAMILY'
        )[];
        readonly from?: string;
        readonly to?: string;
        /** @description Default KEY_MILESTONES */
        readonly detailLevel?: 'OVERVIEW' | 'KEY_MILESTONES' | 'DETAILED';
        readonly includeRewards?: boolean;
        /** @description Private notes on the goals, their exported nodes and financial impacts */
        readonly includeNotes?: boolean;
        readonly includeFinancialImpacts?: boolean;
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
          readonly 'application/json': components['schemas']['RoadmapExport'];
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
  readonly listFitnessMetrics: {
    readonly parameters: {
      readonly query?: {
        readonly kind?: readonly ('BODY' | 'STRENGTH' | 'ENDURANCE' | 'MOBILITY' | 'OTHER')[];
        readonly goalId?: string;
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
          readonly 'application/json': components['schemas']['PageResponseFitnessMetric'];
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
  readonly createFitnessMetric: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FitnessMetricRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FitnessMetric'];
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
  readonly getFitnessMetric: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly fitnessMetricId: string;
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
          readonly 'application/json': components['schemas']['FitnessMetric'];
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
  readonly replaceFitnessMetric: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly fitnessMetricId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FitnessMetricRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FitnessMetric'];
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
  readonly deleteFitnessMetric: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly fitnessMetricId: string;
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
  readonly listFitnessMetricEntries: {
    readonly parameters: {
      readonly query?: {
        readonly from?: string;
        readonly to?: string;
        readonly page?: number;
        readonly size?: number;
        readonly sort?: readonly string[];
      };
      readonly header?: never;
      readonly path: {
        readonly fitnessMetricId: string;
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
          readonly 'application/json': components['schemas']['PageResponseFitnessMetricEntry'];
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
  readonly addFitnessMetricEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly fitnessMetricId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FitnessMetricEntryRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FitnessMetric'];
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
  readonly deleteFitnessMetricEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly fitnessMetricId: string;
        readonly metricEntryId: string;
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
  readonly listFitnessProductNotes: {
    readonly parameters: {
      readonly query?: {
        readonly status?: readonly ('USING' | 'CONSIDERING' | 'STOPPED')[];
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
          readonly 'application/json': components['schemas']['PageResponseFitnessProductNote'];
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
  readonly createFitnessProductNote: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FitnessProductNoteRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FitnessProductNote'];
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
  readonly getFitnessProductNote: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly productNoteId: string;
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
          readonly 'application/json': components['schemas']['FitnessProductNote'];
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
  readonly replaceFitnessProductNote: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly productNoteId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FitnessProductNoteRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FitnessProductNote'];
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
  readonly deleteFitnessProductNote: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly productNoteId: string;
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
  readonly getFitnessProfile: {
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
          readonly 'application/json': components['schemas']['FitnessProfile'];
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
  readonly replaceFitnessProfile: {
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
        readonly 'application/json': components['schemas']['FitnessProfileRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FitnessProfile'];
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
  readonly listFitnessTrainingSessions: {
    readonly parameters: {
      readonly query?: {
        readonly from?: string;
        readonly to?: string;
        readonly kind?: readonly ('STRENGTH' | 'CARDIO' | 'MOBILITY' | 'SPORT' | 'OTHER')[];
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
          readonly 'application/json': components['schemas']['PageResponseFitnessTrainingSession'];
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
  readonly createFitnessTrainingSession: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FitnessTrainingSessionRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FitnessTrainingSession'];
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
  readonly getFitnessTrainingSession: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly trainingSessionId: string;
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
          readonly 'application/json': components['schemas']['FitnessTrainingSession'];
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
  readonly replaceFitnessTrainingSession: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly trainingSessionId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FitnessTrainingSessionRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FitnessTrainingSession'];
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
  readonly deleteFitnessTrainingSession: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly trainingSessionId: string;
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
  readonly getFitnessWeek: {
    readonly parameters: {
      readonly query?: {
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
          readonly 'application/json': components['schemas']['FitnessWeek'];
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
  readonly getFreelanceProfile: {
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
          readonly 'application/json': components['schemas']['FreelanceProfile'];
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
  readonly replaceFreelanceProfile: {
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
        readonly 'application/json': components['schemas']['FreelanceProfileRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FreelanceProfile'];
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
  readonly listFreelanceProjects: {
    readonly parameters: {
      readonly query?: {
        readonly stage?: readonly (
          'LEAD' | 'PROPOSED' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'LOST'
        )[];
        readonly goalId?: string;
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
          readonly 'application/json': components['schemas']['PageResponseFreelanceProject'];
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
  readonly createFreelanceProject: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FreelanceProjectRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FreelanceProject'];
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
  readonly getFreelanceProject: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly freelanceProjectId: string;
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
          readonly 'application/json': components['schemas']['FreelanceProject'];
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
  readonly replaceFreelanceProject: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly freelanceProjectId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FreelanceProjectRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FreelanceProject'];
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
  readonly deleteFreelanceProject: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly freelanceProjectId: string;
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
  readonly listFreelanceTimeEntries: {
    readonly parameters: {
      readonly query?: {
        readonly from?: string;
        readonly to?: string;
        readonly page?: number;
        readonly size?: number;
        readonly sort?: readonly string[];
      };
      readonly header?: never;
      readonly path: {
        readonly freelanceProjectId: string;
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
          readonly 'application/json': components['schemas']['PageResponseFreelanceTimeEntry'];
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
  readonly createFreelanceTimeEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly freelanceProjectId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FreelanceTimeEntryRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FreelanceTimeEntry'];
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
  readonly getFreelanceTimeEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly freelanceProjectId: string;
        readonly timeEntryId: string;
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
          readonly 'application/json': components['schemas']['FreelanceTimeEntry'];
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
  readonly replaceFreelanceTimeEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly freelanceProjectId: string;
        readonly timeEntryId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['FreelanceTimeEntryRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['FreelanceTimeEntry'];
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
  readonly deleteFreelanceTimeEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly freelanceProjectId: string;
        readonly timeEntryId: string;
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
  readonly getFreelanceSummary: {
    readonly parameters: {
      readonly query?: {
        readonly from?: string;
        readonly to?: string;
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
          readonly 'application/json': components['schemas']['FreelanceSummary'];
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
  readonly listHobbies: {
    readonly parameters: {
      readonly query?: {
        readonly status?: readonly ('ACTIVE' | 'PAUSED' | 'STOPPED')[];
        readonly goalId?: string;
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
          readonly 'application/json': components['schemas']['PageResponseHobby'];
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
  readonly createHobby: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['HobbyRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Hobby'];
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
  readonly getHobbyWeek: {
    readonly parameters: {
      readonly query?: {
        /** @description Any day of the ISO week (Monday–Sunday); default today (UTC) */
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
          readonly 'application/json': components['schemas']['HobbyWeek'];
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
  readonly getHobby: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly hobbyId: string;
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
          readonly 'application/json': components['schemas']['Hobby'];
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
  readonly replaceHobby: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly hobbyId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['HobbyRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Hobby'];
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
  readonly deleteHobby: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly hobbyId: string;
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
  readonly assessHobby: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly hobbyId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['HobbyLevelAssessmentRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['Hobby'];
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
  readonly deleteHobbyAssessment: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly hobbyId: string;
        readonly hobbyAssessmentId: string;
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
  readonly listHobbyPracticeSessions: {
    readonly parameters: {
      readonly query?: {
        /** @description First day, inclusive */
        readonly from?: string;
        /** @description Last day, inclusive */
        readonly to?: string;
        readonly page?: number;
        readonly size?: number;
        readonly sort?: readonly string[];
      };
      readonly header?: never;
      readonly path: {
        readonly hobbyId: string;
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
          readonly 'application/json': components['schemas']['PageResponseHobbyPracticeSession'];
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
  readonly createHobbyPracticeSession: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly hobbyId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['HobbyPracticeSessionRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['HobbyPracticeSession'];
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
  readonly getHobbyPracticeSession: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly hobbyId: string;
        readonly practiceSessionId: string;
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
          readonly 'application/json': components['schemas']['HobbyPracticeSession'];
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
  readonly replaceHobbyPracticeSession: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly hobbyId: string;
        readonly practiceSessionId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['HobbyPracticeSessionRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['HobbyPracticeSession'];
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
  readonly deleteHobbyPracticeSession: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly hobbyId: string;
        readonly practiceSessionId: string;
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
  readonly getMe: {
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
          readonly 'application/json': components['schemas']['Me'];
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
  readonly listPropertyCandidates: {
    readonly parameters: {
      readonly query?: {
        readonly stage?: readonly components['schemas']['PropertyCandidateStage'][];
        readonly goalId?: string;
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
          readonly 'application/json': components['schemas']['PageResponsePropertyCandidate'];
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
  readonly createPropertyCandidate: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['PropertyCandidateRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['PropertyCandidate'];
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
  readonly getPropertyCandidate: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly propertyCandidateId: string;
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
          readonly 'application/json': components['schemas']['PropertyCandidate'];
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
  readonly replacePropertyCandidate: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly propertyCandidateId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['PropertyCandidateRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['PropertyCandidate'];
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
  readonly deletePropertyCandidate: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly propertyCandidateId: string;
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
  readonly evaluatePropertyCandidate: {
    readonly parameters: {
      readonly query?: {
        readonly financingOptionId?: string;
      };
      readonly header?: never;
      readonly path: {
        readonly propertyCandidateId: string;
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
          readonly 'application/json': components['schemas']['PropertyEvaluation'];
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
  readonly listRelationshipLivingPlans: {
    readonly parameters: {
      readonly query?: {
        readonly status?: readonly components['schemas']['RelationshipLivingPlanStatus'][];
        readonly goalId?: string;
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
          readonly 'application/json': components['schemas']['PageResponseRelationshipLivingPlan'];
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
  readonly createRelationshipLivingPlan: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['RelationshipLivingPlanRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['RelationshipLivingPlan'];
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
  readonly getRelationshipLivingPlan: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly livingPlanId: string;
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
          readonly 'application/json': components['schemas']['RelationshipLivingPlan'];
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
  readonly replaceRelationshipLivingPlan: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly livingPlanId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['RelationshipLivingPlanRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['RelationshipLivingPlan'];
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
  readonly deleteRelationshipLivingPlan: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly livingPlanId: string;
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
  readonly listRelationshipLivingPlanImpacts: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly livingPlanId: string;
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
          readonly 'application/json': readonly components['schemas']['RelationshipPlanImpact'][];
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
  readonly listTradingJournalEntries: {
    readonly parameters: {
      readonly query?: {
        readonly from?: string;
        readonly to?: string;
        readonly kind?: readonly ('STUDY' | 'REFLECTION' | 'RULE_CHANGE' | 'OTHER')[];
        readonly tradingTopicId?: string;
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
          readonly 'application/json': components['schemas']['PageResponseTradingJournalEntry'];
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
  readonly createTradingJournalEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['TradingJournalEntryRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['TradingJournalEntry'];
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
  readonly getTradingJournalEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly journalEntryId: string;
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
          readonly 'application/json': components['schemas']['TradingJournalEntry'];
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
  readonly replaceTradingJournalEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly journalEntryId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['TradingJournalEntryRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['TradingJournalEntry'];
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
  readonly deleteTradingJournalEntry: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly journalEntryId: string;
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
  readonly listTradingRiskReviews: {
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
          readonly 'application/json': components['schemas']['PageResponseTradingRiskReview'];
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
  readonly createTradingRiskReview: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['TradingRiskReviewRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['TradingRiskReview'];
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
  readonly getTradingRiskReview: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly riskReviewId: string;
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
          readonly 'application/json': components['schemas']['TradingRiskReview'];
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
  readonly replaceTradingRiskReview: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly riskReviewId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['TradingRiskReviewRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['TradingRiskReview'];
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
  readonly deleteTradingRiskReview: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly riskReviewId: string;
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
  readonly listTradingTopics: {
    readonly parameters: {
      readonly query?: {
        readonly status?: readonly ('TO_LEARN' | 'LEARNING' | 'PRACTISING' | 'DONE')[];
        readonly area?: readonly components['schemas']['TradingTopicArea'][];
        readonly goalId?: string;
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
          readonly 'application/json': components['schemas']['PageResponseTradingTopic'];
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
  readonly createTradingTopic: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['TradingTopicRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['TradingTopic'];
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
  readonly getTradingTopic: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly tradingTopicId: string;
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
          readonly 'application/json': components['schemas']['TradingTopic'];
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
  readonly replaceTradingTopic: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly tradingTopicId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['TradingTopicRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['TradingTopic'];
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
  readonly deleteTradingTopic: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly tradingTopicId: string;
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
  readonly listTradingPaperTrades: {
    readonly parameters: {
      readonly query?: {
        readonly mode?: 'PAPER' | 'REAL';
        readonly open?: boolean;
        readonly from?: string;
        readonly to?: string;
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
          readonly 'application/json': components['schemas']['PageResponseTradingPaperTrade'];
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
  readonly createTradingPaperTrade: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path?: never;
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['TradingPaperTradeRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['TradingPaperTrade'];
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
  readonly getTradingTradeSummary: {
    readonly parameters: {
      readonly query?: {
        readonly mode?: 'PAPER' | 'REAL';
        readonly from?: string;
        readonly to?: string;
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
          readonly 'application/json': components['schemas']['TradingTradeSummary'];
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
  readonly getTradingPaperTrade: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: never;
      readonly path: {
        readonly paperTradeId: string;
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
          readonly 'application/json': components['schemas']['TradingPaperTrade'];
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
  readonly replaceTradingPaperTrade: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly paperTradeId: string;
      };
      readonly cookie?: never;
    };
    readonly requestBody: {
      readonly content: {
        readonly 'application/json': components['schemas']['TradingPaperTradeRequest'];
      };
    };
    readonly responses: {
      /** @description OK */
      readonly 200: {
        headers: {
          readonly [name: string]: unknown;
        };
        content: {
          readonly 'application/json': components['schemas']['TradingPaperTrade'];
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
  readonly deleteTradingPaperTrade: {
    readonly parameters: {
      readonly query?: never;
      readonly header?: {
        readonly 'If-Match'?: string;
      };
      readonly path: {
        readonly paperTradeId: string;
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
}
