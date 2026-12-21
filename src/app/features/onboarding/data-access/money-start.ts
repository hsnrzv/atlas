import type { IncomeBasis } from '../../../core/models/finance';
import type { OnboardingFinancialBaseline } from '../../../core/models/onboarding';

/** The setup money form: monthly figures as typed; blank amounts are left out. */
export interface MoneyStartModel {
  currency: string;
  income: string;
  basis: IncomeBasis;
  expenses: string;
  savings: string;
}

export type MoneyStartField = keyof MoneyStartModel;

export const EMPTY_MONEY_START: MoneyStartModel = {
  currency: 'EUR',
  income: '',
  basis: 'UNKNOWN',
  expenses: '',
  savings: '',
};

/** `2026-11-01` for any day in November 2026, in the owner's time zone. */
export function firstOfMonth(today: Date): string {
  const month = String(today.getMonth() + 1).padStart(2, '0');
  return `${today.getFullYear()}-${month}-01`;
}

/**
 * Turns the typed figures into the onboarding `financial-baseline` payload: at most one monthly income, one monthly
 * expense and one monthly saving contribution, each from `effectiveFrom`. `null` when every amount is blank, so the
 * step is not sent. Amounts stay the strings the owner typed; the backend validates them.
 */
export function toMoneyStartDraft(
  model: MoneyStartModel,
  effectiveFrom: string,
): OnboardingFinancialBaseline | null {
  const currency = model.currency.trim().toUpperCase();
  const money = (amount: string) => ({ amount: amount.trim(), currency });
  const income = model.income.trim();
  const expenses = model.expenses.trim();
  const savings = model.savings.trim();
  if (!income && !expenses && !savings) {
    return null;
  }
  return {
    incomeSources: income
      ? [
          {
            name: 'Monthly income',
            kind: 'OTHER',
            basis: model.basis,
            money: money(income),
            frequency: 'MONTHLY',
            effectiveFrom,
          },
        ]
      : [],
    expenses: expenses
      ? [
          {
            name: 'Monthly living costs',
            category: 'OTHER',
            money: money(expenses),
            frequency: 'MONTHLY',
            effectiveFrom,
          },
        ]
      : [],
    savingPositions: savings
      ? [
          {
            name: 'Monthly savings',
            category: 'OTHER',
            kind: 'CONTRIBUTION',
            money: money(savings),
            frequency: 'MONTHLY',
            effectiveFrom,
          },
        ]
      : [],
  };
}

const LIST_FIELD: Readonly<Record<string, MoneyStartField>> = {
  incomeSources: 'income',
  expenses: 'expenses',
  savingPositions: 'savings',
};

/**
 * The form field for a backend field error such as `payload.incomeSources[0].money.amount`: currency errors point at
 * the currency, a basis error at the basis, anything else about an item at its amount.
 */
export function moneyStartField(path: string): MoneyStartField | null {
  const match = /^(?:payload\.)?(incomeSources|expenses|savingPositions)\[\d+\]\.?(.*)$/.exec(path);
  if (!match) {
    return null;
  }
  const [, list, rest] = match;
  if (rest === 'money.currency') {
    return 'currency';
  }
  if (rest === 'basis') {
    return 'basis';
  }
  return LIST_FIELD[list];
}
