import type {
  Expense,
  FinancialBaseline,
  GoalImpact,
  IncomeSource,
  SavingPosition,
} from '../../../core/models/finance';
import { destinationLink } from '../../../core/layout/plan-links';
import type { GoalSummary } from '../../../core/models/goal';
import type { IsoDate } from '../../../core/models/planned-date';
import {
  EXPENSE_CATEGORY_LABELS,
  FREQUENCY_LABELS,
  IMPACT_CATEGORY_LABELS,
  IMPACT_STATE_LABELS,
  INCOME_BASIS_LABELS,
  INCOME_KIND_LABELS,
  SAVING_CATEGORY_LABELS,
  SAVING_KIND_LABELS,
  plannedPeriodText,
} from '../../../shared/utils/finance-format';
import { formatMoney } from '../../../shared/utils/money-format';
import { formatPlannedDate } from '../../../shared/utils/planned-date-format';
import type { BaselineKind } from '../components/baseline-item-dialog/baseline-item-dialog';

export interface BaselineItemVm {
  readonly id: string;
  readonly kind: BaselineKind;
  readonly title: string;
  readonly detail: string;
  readonly amount: string;
  readonly origin: string | null;
}

export interface BaselineSectionVm {
  readonly kind: BaselineKind;
  readonly title: string;
  readonly addLabel: string;
  readonly emptyText: string;
  readonly items: readonly BaselineItemVm[];
}

export interface ImpactVm {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly amount: string;
  readonly period: string;
  readonly notes: string | null;
  readonly realized: boolean;
  readonly impact: GoalImpact;
}

export interface ImpactGroupVm {
  readonly goalId: string;
  readonly goalTitle: string;
  /** `null` once the Destination is gone from the list (archived). */
  readonly goalLink: string | null;
  readonly items: readonly ImpactVm[];
}

export interface MoneyVm {
  readonly sections: readonly BaselineSectionVm[];
  readonly impactGroups: readonly ImpactGroupVm[];
  /** Active Destinations an impact can belong to. */
  readonly goals: readonly { readonly id: string; readonly title: string }[];
  /** The first currency the owner used, so a new entry starts in it; `EUR` before any entry. */
  readonly defaultCurrency: string;
}

function day(date: IsoDate | null | undefined, locale: string): string | null {
  return date
    ? (formatPlannedDate({ date, precision: 'DAY' }, locale, 'long')?.text ?? date)
    : null;
}

function period(
  from: IsoDate | null | undefined,
  to: IsoDate | null | undefined,
  locale: string,
): string {
  const start = day(from, locale);
  const end = day(to, locale);
  if (start && end) {
    return `${start} – ${end}`;
  }
  return start ? `from ${start}` : end ? `until ${end}` : '';
}

const join = (...parts: (string | null | undefined)[]) => parts.filter(Boolean).join(' · ');

function incomeVm(item: IncomeSource, locale: string): BaselineItemVm {
  return {
    id: item.id,
    kind: 'income',
    title: item.name,
    detail: join(
      INCOME_KIND_LABELS[item.kind],
      item.basis === 'UNKNOWN' ? null : INCOME_BASIS_LABELS[item.basis],
      FREQUENCY_LABELS[item.frequency],
      period(item.effectiveFrom, item.effectiveTo, locale),
    ),
    amount: formatMoney(item.money, locale),
    origin: item.originImpactId ? 'Realised from a Destination impact' : null,
  };
}

function expenseVm(item: Expense, locale: string): BaselineItemVm {
  const category = EXPENSE_CATEGORY_LABELS[item.category];
  return {
    id: item.id,
    kind: 'expense',
    title: item.name || category,
    detail: join(
      item.name ? category : null,
      FREQUENCY_LABELS[item.frequency],
      period(item.effectiveFrom, item.effectiveTo, locale),
    ),
    amount: formatMoney(item.money, locale),
    origin: item.originImpactId ? 'Realised from a Destination impact' : null,
  };
}

function savingVm(item: SavingPosition, locale: string): BaselineItemVm {
  const category = SAVING_CATEGORY_LABELS[item.category];
  const timing =
    item.kind === 'BALANCE'
      ? `on ${day(item.valuationDate, locale) ?? 'an unknown date'}`
      : join(
          item.frequency ? FREQUENCY_LABELS[item.frequency] : null,
          period(item.effectiveFrom, item.effectiveTo, locale),
        );
  return {
    id: item.id,
    kind: 'saving',
    title: item.name || category,
    detail: join(item.name ? category : null, SAVING_KIND_LABELS[item.kind], timing),
    amount: formatMoney(item.money, locale),
    origin: item.originImpactId ? 'Realised from a Destination impact' : null,
  };
}

function impactVm(impact: GoalImpact, locale: string): ImpactVm {
  return {
    id: impact.id,
    title: impact.title,
    summary: join(IMPACT_CATEGORY_LABELS[impact.category], IMPACT_STATE_LABELS[impact.state]),
    amount: join(formatMoney(impact.money, locale), FREQUENCY_LABELS[impact.frequency]),
    period: plannedPeriodText(impact.effectiveFrom, impact.effectiveTo, locale),
    notes: impact.notes ?? null,
    realized: impact.state === 'REALIZED',
    impact,
  };
}

/** Formatting only: every amount is the owner's entry, shown in its own currency. */
export function toMoneyVm(
  baseline: FinancialBaseline,
  impacts: readonly GoalImpact[],
  goals: readonly GoalSummary[],
  locale: string,
): MoneyVm {
  const titles = new Map(goals.map((goal) => [goal.id, goal.title]));
  const groups = new Map<string, GoalImpact[]>();
  for (const impact of impacts) {
    groups.set(impact.goalId, [...(groups.get(impact.goalId) ?? []), impact]);
  }
  const currency =
    [...baseline.incomeSources, ...baseline.expenses, ...baseline.savingPositions, ...impacts][0]
      ?.money.currency ?? 'EUR';
  return {
    sections: [
      {
        kind: 'income',
        title: 'Income',
        addLabel: 'Add income',
        emptyText: 'No income yet.',
        items: baseline.incomeSources.map((item) => incomeVm(item, locale)),
      },
      {
        kind: 'expense',
        title: 'Expenses',
        addLabel: 'Add expense',
        emptyText: 'No expenses yet.',
        items: baseline.expenses.map((item) => expenseVm(item, locale)),
      },
      {
        kind: 'saving',
        title: 'Savings and investments',
        addLabel: 'Add saving',
        emptyText: 'No savings or investments yet.',
        items: baseline.savingPositions.map((item) => savingVm(item, locale)),
      },
    ],
    impactGroups: [...groups].map(([goalId, items]) => ({
      goalId,
      goalTitle: titles.get(goalId) ?? 'Archived Destination',
      goalLink: titles.has(goalId) ? destinationLink(goalId) : null,
      items: items.map((impact) => impactVm(impact, locale)),
    })),
    goals: goals
      .filter((goal) => goal.status !== 'ARCHIVED')
      .map((goal) => ({ id: goal.id, title: goal.title })),
    defaultCurrency: currency,
  };
}
