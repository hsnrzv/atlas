import type {
  CurrencyProjection,
  GoalImpact,
  Projection,
  ProjectionFigures,
  ProjectionInput,
  ProjectionLine,
  ProjectionSnapshot,
  Scenario,
} from '../../../core/models/finance';
import type { GoalSummary } from '../../../core/models/goal';
import type { Money } from '../../../core/models/money';
import {
  EXCLUSION_LABELS,
  EXPENSE_CATEGORY_LABELS,
  IMPACT_CATEGORY_LABELS,
  IMPACT_STATE_LABELS,
  INCOME_KIND_LABELS,
  SAVING_CATEGORY_LABELS,
  isNegativeAmount,
  monthText,
} from '../../../shared/utils/finance-format';
import { formatMoney } from '../../../shared/utils/money-format';
import type {
  ProjectionCellVm,
  ProjectionTableVm,
} from '../components/projection-table/projection-table';

export const BASELINE_ONLY = 'Baseline and committed impacts';

const FIGURES: readonly { key: keyof ProjectionFigures; label: string; result?: true }[] = [
  { key: 'income', label: 'Income' },
  { key: 'expenses', label: 'Expenses' },
  { key: 'savings', label: 'Savings' },
  { key: 'goalIncome', label: 'Destination income' },
  { key: 'goalCosts', label: 'Destination costs' },
  { key: 'net', label: 'Net', result: true },
  { key: 'netAfterSavings', label: 'Net after savings', result: true },
];

const LINE_LABELS: Readonly<Record<ProjectionLine, string>> = {
  INCOME: 'Income',
  EXPENSES: 'Expenses',
  SAVINGS: 'Savings',
  GOAL_INCOME: 'Destination income',
  GOAL_COSTS: 'Destination costs',
};

const CATEGORY_LABELS: Readonly<Record<ProjectionInput['type'], Readonly<Record<string, string>>>> =
  {
    INCOME_SOURCE: INCOME_KIND_LABELS,
    EXPENSE: EXPENSE_CATEGORY_LABELS,
    SAVING_POSITION: SAVING_CATEGORY_LABELS,
    GOAL_IMPACT: IMPACT_CATEGORY_LABELS,
  };

export interface ProjectionInputVm {
  readonly id: string;
  readonly name: string;
  readonly detail: string;
  readonly amount: string;
}

export interface ProjectionVm {
  readonly heading: string;
  readonly scenario: string;
  readonly tables: readonly ProjectionTableVm[];
  readonly assumptions: readonly string[];
  readonly counted: readonly ProjectionInputVm[];
  readonly excluded: readonly ProjectionInputVm[];
}

export interface ScenarioVm {
  readonly id: string;
  readonly name: string;
  readonly detail: string;
  readonly notes: string | null;
  readonly selected: boolean;
  readonly scenario: Scenario;
}

export interface SnapshotVm {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
  readonly viewing: boolean;
  readonly snapshot: ProjectionSnapshot;
}

export interface ImpactChoiceVm {
  readonly id: string;
  readonly label: string;
}

const join = (...parts: (string | null | undefined)[]) => parts.filter(Boolean).join(' · ');

/** "Jan 2027" from `2027-01`. */
export function shortMonth(month: string, locale: string): string {
  const [year, number] = month.split('-').map(Number);
  if (!year || !number) {
    return month;
  }
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(Date.UTC(year, number - 1, 1));
}

function cell(money: Money, locale: string): ProjectionCellVm {
  return { text: formatMoney(money, locale), negative: isNegativeAmount(money.amount) };
}

function period(from: string, months: number, locale: string): string {
  return `${months} ${months === 1 ? 'month' : 'months'} from ${monthText(from, locale)}`;
}

function tableVm(currency: CurrencyProjection, locale: string): ProjectionTableVm {
  return {
    currency: currency.currency,
    caption: `In ${currency.currency}`,
    months: currency.months.map((month) => shortMonth(month.month, locale)),
    rows: FIGURES.map((figure) => ({
      label: figure.label,
      cells: currency.months.map((month) => cell(month.figures[figure.key], locale)),
      total: cell(currency.totals[figure.key], locale),
      result: figure.result ?? false,
    })),
  };
}

function inputVm(
  input: ProjectionInput,
  goalTitles: ReadonlyMap<string, string>,
  locale: string,
): ProjectionInputVm {
  const category = CATEGORY_LABELS[input.type][input.category] ?? input.category;
  const goal = input.goalId ? (goalTitles.get(input.goalId) ?? 'Archived Destination') : null;
  return {
    id: input.id,
    name: input.name || category,
    detail: join(
      goal,
      input.state ? IMPACT_STATE_LABELS[input.state] : null,
      input.excludedReason
        ? EXCLUSION_LABELS[input.excludedReason]
        : input.line
          ? LINE_LABELS[input.line]
          : null,
    ),
    amount: formatMoney(input.money, locale),
  };
}

/** Formatting only: every figure is the backend's, per currency and never converted or summed here. */
export function toProjectionVm(
  projection: Projection,
  goals: readonly GoalSummary[],
  locale: string,
): ProjectionVm {
  const titles = new Map(goals.map((goal) => [goal.id, goal.title]));
  return {
    heading: period(projection.from, projection.months, locale),
    scenario: projection.scenario ? `Scenario: ${projection.scenario.name}` : BASELINE_ONLY,
    tables: projection.currencies.map((currency) => tableVm(currency, locale)),
    assumptions: projection.assumptions,
    counted: projection.inputs
      .filter((input) => !input.excludedReason)
      .map((input) => inputVm(input, titles, locale)),
    excluded: projection.inputs
      .filter((input) => input.excludedReason)
      .map((input) => inputVm(input, titles, locale)),
  };
}

export function toScenarioVms(
  scenarios: readonly Scenario[],
  selectedId: string | null | undefined,
): ScenarioVm[] {
  return scenarios.map((scenario) => ({
    id: scenario.id,
    name: scenario.name,
    detail:
      scenario.impactIds.length === 1
        ? '1 Destination impact'
        : `${scenario.impactIds.length} Destination impacts`,
    notes: scenario.assumptionNotes ?? null,
    selected: scenario.id === selectedId,
    scenario,
  }));
}

export function toSnapshotVms(
  snapshots: readonly ProjectionSnapshot[],
  viewingId: string | null | undefined,
  locale: string,
): SnapshotVm[] {
  const saved = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });
  return snapshots.map((snapshot) => ({
    id: snapshot.id,
    title: snapshot.label || `Saved ${saved.format(new Date(snapshot.generatedAt))}`,
    detail: join(
      snapshot.scenarioName ? `Scenario: ${snapshot.scenarioName}` : BASELINE_ONLY,
      period(snapshot.from, snapshot.months, locale),
      snapshot.label ? `saved ${saved.format(new Date(snapshot.generatedAt))}` : null,
    ),
    viewing: snapshot.id === viewingId,
    snapshot,
  }));
}

/** Impacts a scenario can include: everything not yet realised, labelled with its Destination. */
export function toImpactChoices(
  impacts: readonly GoalImpact[],
  goals: readonly GoalSummary[],
  locale: string,
): ImpactChoiceVm[] {
  const titles = new Map(goals.map((goal) => [goal.id, goal.title]));
  return impacts
    .filter((impact) => impact.state !== 'REALIZED')
    .map((impact) => ({
      id: impact.id,
      label: join(
        titles.get(impact.goalId) ?? 'Archived Destination',
        impact.title,
        formatMoney(impact.money, locale),
        IMPACT_STATE_LABELS[impact.state],
      ),
    }));
}

/** Months the projection can start in: a year back to two years ahead of `today`. */
export function startMonthOptions(
  today: Date,
  locale: string,
): { readonly value: string; readonly label: string }[] {
  return Array.from({ length: 37 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - 12 + index, 1);
    const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    return { value, label: monthText(value, locale) };
  });
}
