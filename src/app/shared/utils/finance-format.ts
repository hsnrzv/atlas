import type { CapacityConflictType } from '../../core/models/capacity';
import type {
  BaselineFrequency,
  ExpenseCategory,
  ImpactCategory,
  ImpactFrequency,
  ImpactState,
  IncomeBasis,
  IncomeKind,
  ProjectionExclusion,
  SavingCategory,
  SavingKind,
} from '../../core/models/finance';
import type { PlannedDate } from '../../core/models/planned-date';
import { formatPlannedDate } from './planned-date-format';

/** Display labels of the finance and capacity enums (API-CONTRACT §9.8, §9.9); the keys never change. */

export const IMPACT_CATEGORY_LABELS: Readonly<Record<ImpactCategory, string>> = {
  INCOME: 'Income',
  EXPENSE: 'Expense',
  SAVINGS: 'Savings',
  ASSET: 'Asset',
  LIABILITY: 'Liability',
  DEBT_SERVICE: 'Debt service',
  ONE_TIME_COST: 'One-time cost',
};

export const IMPACT_STATE_LABELS: Readonly<Record<ImpactState, string>> = {
  PLANNED: 'Planned',
  SCENARIO: 'Scenario',
  COMMITTED: 'Committed',
  REALIZED: 'Realised',
};

export const FREQUENCY_LABELS: Readonly<Record<ImpactFrequency, string>> = {
  ONE_TIME: 'One time',
  WEEKLY: 'Weekly',
  MONTHLY: 'Monthly',
  QUARTERLY: 'Quarterly',
  YEARLY: 'Yearly',
  CUSTOM: 'Custom schedule',
};

export const BASELINE_FREQUENCIES: readonly BaselineFrequency[] = [
  'MONTHLY',
  'WEEKLY',
  'QUARTERLY',
  'YEARLY',
  'ONE_TIME',
];

export const INCOME_KIND_LABELS: Readonly<Record<IncomeKind, string>> = {
  EMPLOYMENT: 'Employment',
  FREELANCE: 'Freelance',
  RENTAL: 'Rental',
  OTHER: 'Other',
};

export const INCOME_BASIS_LABELS: Readonly<Record<IncomeBasis, string>> = {
  NET: 'Net',
  GROSS: 'Gross',
  UNKNOWN: 'Not sure',
};

export const EXPENSE_CATEGORY_LABELS: Readonly<Record<ExpenseCategory, string>> = {
  RENT: 'Rent',
  GROCERIES: 'Groceries',
  HOUSEHOLD: 'Household',
  INTERNET: 'Internet',
  ELECTRICITY: 'Electricity',
  INSURANCE: 'Insurance',
  GYM: 'Gym',
  CLOTHES: 'Clothes',
  HOBBIES: 'Hobbies',
  STREAMING: 'Streaming',
  ONLINE_COURSES: 'Online courses',
  EDUCATION: 'Education',
  PUBLIC_TRANSPORT: 'Public transport',
  DEBT_SERVICE: 'Debt service',
  OTHER: 'Other',
};

export const SAVING_CATEGORY_LABELS: Readonly<Record<SavingCategory, string>> = {
  EMERGENCY_RESERVE: 'Emergency reserve',
  ETF: 'ETF',
  STOCK: 'Stocks',
  CASH: 'Cash',
  OTHER: 'Other',
};

export const SAVING_KIND_LABELS: Readonly<Record<SavingKind, string>> = {
  BALANCE: 'Balance',
  CONTRIBUTION: 'Regular contribution',
};

export const EXCLUSION_LABELS: Readonly<Record<ProjectionExclusion, string>> = {
  REALIZED: 'Realised: counted as its baseline item',
  NOT_COMMITTED: 'Not committed: only in a scenario',
  NOT_IN_SCENARIO: 'Not part of this scenario',
  NOT_CASH_FLOW: 'Not a cash flow (asset or liability value)',
  OUTSIDE_PERIOD: 'Outside the projected months',
};

export const CONFLICT_LABELS: Readonly<Record<CapacityConflictType, string>> = {
  NO_AVAILABILITY: 'No availability',
  COMMITMENTS_EXCEED_AVAILABILITY: 'Commitments exceed availability',
  OVER_CAPACITY: 'Over capacity',
};

/** Options for a select, in declaration order. */
export function labelOptions<K extends string>(
  labels: Readonly<Record<K, string>>,
): readonly { readonly value: K; readonly label: string }[] {
  return (Object.keys(labels) as K[]).map((value) => ({ value, label: labels[value] }));
}

/** "4 h 30 min", "45 min", "0 h"; whole minutes from the backend, no rounding of meaning. */
export function formatMinutes(minutes: number): string {
  const sign = minutes < 0 ? '−' : '';
  const value = Math.abs(minutes);
  const hours = Math.floor(value / 60);
  const rest = value % 60;
  if (hours === 0) {
    return rest === 0 ? '0 h' : `${sign}${rest} min`;
  }
  return `${sign}${hours} h${rest ? ` ${rest} min` : ''}`;
}

/** "January 2027" from `2027-01`. */
export function monthText(month: string, locale: string): string {
  const [year, number] = month.split('-').map(Number);
  if (!year || !number) {
    return month;
  }
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(Date.UTC(year, number - 1, 1));
}

/** A decimal string is negative; checks the sign only, never parses the amount. */
export const isNegativeAmount = (amount: string): boolean => amount.trim().startsWith('-');

/** "0", "0.00" or "-0.00"; reads the digits only, never parses the amount. */
export const isZeroAmount = (amount: string): boolean => /^[-+]?0*(\.0*)?$/.test(amount.trim());

/** "From October 2027" or "October 2027 – September 2028", as precise as the planned dates and no more. */
export function plannedPeriodText(
  from: PlannedDate,
  to: PlannedDate | null | undefined,
  locale: string,
): string {
  const text = (date: PlannedDate) => formatPlannedDate(date, locale, 'long')?.text ?? date.date;
  return to ? `${text(from)} – ${text(to)}` : `From ${text(from)}`;
}
