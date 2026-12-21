import type { GoalId } from './goal';
import type { NodeId } from './goal-node';
import type { Money } from './money';
import type { IsoDate, IsoInstant, PlannedDate } from './planned-date';

/**
 * Finance (API-CONTRACT §9.8, backend Phase 6). The backend owns every figure: the frontend shows the amounts the
 * owner entered and the projection the backend calculated, and never adds, converts or estimates money
 * (frontend.md §6.4). Amounts are decimal strings; different currencies are never combined.
 */

/** Recurrence of a baseline item. */
export type BaselineFrequency = 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';

/** Recurrence of a goal impact; `CUSTOM` follows its `schedule`. */
export type ImpactFrequency = BaselineFrequency | 'CUSTOM';

export type IncomeKind = 'EMPLOYMENT' | 'FREELANCE' | 'RENTAL' | 'OTHER';
/** Never assumed: `UNKNOWN` until the owner says whether the amount is gross or net. */
export type IncomeBasis = 'GROSS' | 'NET' | 'UNKNOWN';
export type ExpenseCategory =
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
export type SavingCategory = 'EMERGENCY_RESERVE' | 'ETF' | 'STOCK' | 'CASH' | 'OTHER';
/** A `BALANCE` is a value on a date; a `CONTRIBUTION` recurs like an expense. */
export type SavingKind = 'BALANCE' | 'CONTRIBUTION';

export interface IncomeSource {
  readonly id: string;
  readonly name: string;
  readonly kind: IncomeKind;
  readonly basis: IncomeBasis;
  readonly money: Money;
  readonly frequency: BaselineFrequency;
  readonly effectiveFrom: IsoDate;
  readonly effectiveTo?: IsoDate | null;
  readonly notes?: string | null;
  /** The goal impact this item was realised from. */
  readonly originImpactId?: string | null;
}

export interface Expense {
  readonly id: string;
  readonly name?: string | null;
  readonly category: ExpenseCategory;
  readonly money: Money;
  readonly frequency: BaselineFrequency;
  readonly effectiveFrom: IsoDate;
  readonly effectiveTo?: IsoDate | null;
  readonly notes?: string | null;
  readonly originImpactId?: string | null;
}

export interface SavingPosition {
  readonly id: string;
  readonly name?: string | null;
  readonly category: SavingCategory;
  readonly kind: SavingKind;
  readonly money: Money;
  /** `CONTRIBUTION` only. */
  readonly frequency?: BaselineFrequency | null;
  readonly effectiveFrom?: IsoDate | null;
  readonly effectiveTo?: IsoDate | null;
  /** `BALANCE` only. */
  readonly valuationDate?: IsoDate | null;
  readonly notes?: string | null;
  readonly originImpactId?: string | null;
}

/** `GET /finance/baseline`: one versioned aggregate (`version` 0 before the first write). */
export interface FinancialBaseline {
  readonly version: number;
  readonly updatedAt?: IsoInstant | null;
  readonly incomeSources: readonly IncomeSource[];
  readonly expenses: readonly Expense[];
  readonly savingPositions: readonly SavingPosition[];
}

/** An item to keep (with its `id`) or add (without one); items left out are removed. */
type Input<T extends { readonly id: string }> = Omit<T, 'id' | 'originImpactId'> & {
  readonly id?: string | null;
};

export type IncomeSourceInput = Input<IncomeSource>;
export type ExpenseInput = Input<Expense>;
export type SavingPositionInput = Input<SavingPosition>;

/** `PUT /finance/baseline` and the onboarding `financial-baseline` step payload: the whole baseline. */
export interface FinancialBaselineDraft {
  readonly incomeSources: readonly IncomeSourceInput[];
  readonly expenses: readonly ExpenseInput[];
  readonly savingPositions: readonly SavingPositionInput[];
}

export type ImpactCategory =
  'INCOME' | 'EXPENSE' | 'SAVINGS' | 'ASSET' | 'LIABILITY' | 'DEBT_SERVICE' | 'ONE_TIME_COST';

/** `REALIZED` is only reached through realise, which creates or links the actual baseline item. */
export type ImpactState = 'PLANNED' | 'SCENARIO' | 'COMMITTED' | 'REALIZED';
export type EditableImpactState = Exclude<ImpactState, 'REALIZED'>;

export interface MoneyRange {
  readonly low: Money;
  readonly high: Money;
}

export interface ScheduleItem {
  readonly date: IsoDate;
  readonly money: Money;
}

export interface BaselineItemRef {
  readonly id: string;
  readonly type: 'INCOME_SOURCE' | 'EXPENSE' | 'SAVING_POSITION';
}

/** A planned money effect of a Destination (`/finance/goal-impacts`); it never changes the baseline by itself. */
export interface GoalImpact {
  readonly id: string;
  readonly version: number;
  readonly goalId: GoalId;
  readonly nodeId?: NodeId | null;
  readonly title: string;
  readonly category: ImpactCategory;
  readonly state: ImpactState;
  readonly money: Money;
  readonly confidence?: MoneyRange | null;
  readonly frequency: ImpactFrequency;
  /** Empty unless `frequency` is `CUSTOM`. */
  readonly schedule: readonly ScheduleItem[];
  readonly effectiveFrom: PlannedDate;
  readonly effectiveTo?: PlannedDate | null;
  readonly notes?: string | null;
  readonly accountCategory?: string | null;
  readonly realizedAt?: IsoInstant | null;
  /** The baseline item a realised impact created or linked. */
  readonly baselineItem?: BaselineItemRef | null;
  readonly createdAt: IsoInstant;
  readonly updatedAt: IsoInstant;
}

/** `POST /finance/goal-impacts` (with an `Idempotency-Key`). */
export interface GoalImpactDraft {
  readonly goalId: GoalId;
  readonly nodeId?: NodeId | null;
  readonly title: string;
  readonly category: ImpactCategory;
  readonly state?: EditableImpactState;
  readonly money: Money;
  readonly confidence?: MoneyRange | null;
  readonly frequency: ImpactFrequency;
  readonly schedule?: readonly ScheduleItem[] | null;
  readonly effectiveFrom: PlannedDate;
  readonly effectiveTo?: PlannedDate | null;
  readonly notes?: string | null;
  readonly accountCategory?: string | null;
}

/** `PATCH /finance/goal-impacts/{id}` (JSON merge patch): `null` clears an optional field. */
export type GoalImpactPatch = {
  readonly [K in keyof Omit<GoalImpactDraft, 'goalId'>]?: GoalImpactDraft[K] | null;
};

export interface GoalImpactQuery {
  readonly goalId?: GoalId;
  readonly state?: readonly ImpactState[];
  readonly category?: readonly ImpactCategory[];
}

/** A named selection of impacts with the owner's assumptions (`/finance/scenarios`). */
export interface Scenario {
  readonly id: string;
  readonly version: number;
  readonly name: string;
  readonly assumptionNotes?: string | null;
  /** Deleted impacts drop out. */
  readonly impactIds: readonly string[];
  readonly createdAt: IsoInstant;
  readonly updatedAt: IsoInstant;
}

export interface ScenarioDraft {
  readonly name: string;
  readonly assumptionNotes: string | null;
  readonly impactIds: readonly string[];
}

/** `YYYY-MM`. */
export type IsoMonth = string;

export interface ProjectionQuery {
  readonly scenarioId?: string | null;
  readonly from?: IsoMonth | null;
  /** 1 to 120; the backend defaults to 12. */
  readonly months?: number | null;
}

export interface ProjectionFigures {
  readonly income: Money;
  readonly expenses: Money;
  readonly savings: Money;
  readonly goalIncome: Money;
  readonly goalCosts: Money;
  readonly net: Money;
  readonly netAfterSavings: Money;
}

export interface ProjectionMonth {
  readonly month: IsoMonth;
  readonly figures: ProjectionFigures;
}

export interface CurrencyProjection {
  readonly currency: string;
  readonly months: readonly ProjectionMonth[];
  readonly totals: ProjectionFigures;
}

export type ProjectionExclusion =
  'REALIZED' | 'NOT_COMMITTED' | 'NOT_IN_SCENARIO' | 'NOT_CASH_FLOW' | 'OUTSIDE_PERIOD';

export type ProjectionLine = 'INCOME' | 'EXPENSES' | 'SAVINGS' | 'GOAL_INCOME' | 'GOAL_COSTS';

/** One baseline item or impact the projection looked at: counted per month, or excluded with a reason. */
export interface ProjectionInput {
  readonly id: string;
  readonly type: 'INCOME_SOURCE' | 'EXPENSE' | 'SAVING_POSITION' | 'GOAL_IMPACT';
  readonly version: number;
  readonly name?: string | null;
  readonly category: string;
  readonly money: Money;
  readonly frequency?: ImpactFrequency | null;
  readonly effectiveFrom?: IsoDate | null;
  readonly effectiveTo?: IsoDate | null;
  readonly goalId?: GoalId | null;
  readonly state?: ImpactState | null;
  readonly line?: ProjectionLine | null;
  readonly excludedReason?: ProjectionExclusion | null;
  readonly amounts: readonly { readonly month: IsoMonth; readonly money: Money }[];
}

export interface ProjectionScenario {
  readonly id: string;
  readonly version: number;
  readonly name: string;
  readonly assumptionNotes?: string | null;
}

/** `GET /finance/projections`: deterministic monthly cash flow with its inputs and assumptions. */
export interface Projection {
  readonly from: IsoMonth;
  readonly months: number;
  /** `null`: the baseline and `COMMITTED` impacts only. */
  readonly scenario?: ProjectionScenario | null;
  readonly baselineVersion: number;
  readonly calculationVersion: string;
  readonly assumptions: readonly string[];
  /** Sorted by currency; never converted. */
  readonly currencies: readonly CurrencyProjection[];
  readonly inputs: readonly ProjectionInput[];
}

/** A stored, immutable projection (`/finance/projection-snapshots`). */
export interface ProjectionSnapshot {
  readonly id: string;
  readonly label?: string | null;
  /** `null` without a scenario or after it was deleted; `scenarioName` keeps the name. */
  readonly scenarioId?: string | null;
  readonly scenarioName?: string | null;
  readonly from: IsoMonth;
  readonly months: number;
  readonly calculationVersion: string;
  readonly generatedAt: IsoInstant;
  /** Only when read one by one. */
  readonly projection?: Projection | null;
}

export interface ProjectionSnapshotDraft extends ProjectionQuery {
  readonly label?: string | null;
}

/** Dashboard `moneySnapshot` (BE-6.20): the current month per currency, as in the projection without a scenario. */
export interface MoneySnapshot {
  readonly month: IsoMonth;
  readonly baselineVersion: number;
  readonly currencies: readonly MoneySnapshotCurrency[];
}

export interface MoneySnapshotCurrency {
  readonly currency: string;
  readonly income: Money;
  readonly expenses: Money;
  readonly savings: Money;
  /** `COMMITTED` impacts. */
  readonly goalIncome: Money;
  readonly goalCosts: Money;
  readonly net: Money;
  readonly netAfterSavings: Money;
  /** `PLANNED` and `SCENARIO` impacts of the month; not part of `net`. */
  readonly planned: {
    readonly goalIncome: Money;
    readonly goalCosts: Money;
    readonly savings: Money;
  };
}
