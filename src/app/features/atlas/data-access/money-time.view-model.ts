import type { DashboardTimeCapacity } from '../../../core/models/capacity';
import type { MoneySnapshot, MoneySnapshotCurrency } from '../../../core/models/finance';
import type { Money } from '../../../core/models/money';
import {
  CONFLICT_LABELS,
  formatMinutes,
  isNegativeAmount,
  isZeroAmount,
  monthText,
} from '../../../shared/utils/finance-format';
import { formatMoney } from '../../../shared/utils/money-format';
import type { FigureVm, MoneyTileVm, TimeTileVm } from '../components/money-time/money-time';

function figure(label: string, money: Money, locale: string): FigureVm {
  return {
    label,
    value: formatMoney(money, locale),
    negative: isNegativeAmount(money.amount),
  };
}

function currencyVm(entry: MoneySnapshotCurrency, locale: string): MoneyTileVm['currencies'][0] {
  const figures = [
    figure('Income', entry.income, locale),
    figure('Expenses', entry.expenses, locale),
    figure('Savings', entry.savings, locale),
  ];
  if (!isZeroAmount(entry.goalIncome.amount)) {
    figures.push(figure('Destination income', entry.goalIncome, locale));
  }
  if (!isZeroAmount(entry.goalCosts.amount)) {
    figures.push(figure('Destination costs', entry.goalCosts, locale));
  }
  figures.push(
    figure('Net', entry.net, locale),
    figure('Net after savings', entry.netAfterSavings, locale),
  );
  const planned = [
    ['costs', entry.planned.goalCosts],
    ['income', entry.planned.goalIncome],
    ['savings', entry.planned.savings],
  ] as const;
  const plannedParts = planned
    .filter(([, money]) => !isZeroAmount(money.amount))
    .map(([label, money]) => `${label} ${formatMoney(money, locale)}`);
  return {
    currency: entry.currency,
    figures,
    planned: plannedParts.length
      ? `Planned for Destinations, not in the net: ${plannedParts.join(' · ')}.`
      : null,
  };
}

export function toMoneyTileVm(snapshot: MoneySnapshot | null, locale: string): MoneyTileVm | null {
  if (!snapshot) {
    return null;
  }
  return {
    title: monthText(snapshot.month, locale),
    currencies: snapshot.currencies.map((entry) => currencyVm(entry, locale)),
  };
}

function weekText(start: string, end: string, locale: string): string {
  const format = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
  const from = new Date(`${start}T00:00:00Z`);
  const to = new Date(`${end}T00:00:00Z`);
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
    return `${start} – ${end}`;
  }
  return format.formatRange(from, to);
}

function minutesFigure(label: string, minutes: number | null): FigureVm {
  return {
    label,
    value: minutes === null ? 'Not set' : formatMinutes(minutes),
    negative: minutes !== null && minutes < 0,
  };
}

export function toTimeTileVm(
  time: DashboardTimeCapacity | null,
  locale: string,
): TimeTileVm | null {
  if (!time) {
    return null;
  }
  const estimate = time.unplannedEstimateMinutes;
  return {
    title: `Week of ${weekText(time.weekStart, time.weekEnd, locale)}`,
    figures: [
      minutesFigure('Available', time.availableMinutes),
      minutesFigure('Commitments', time.committedMinutes),
      minutesFigure('Planned for Destinations', time.plannedMinutes),
      minutesFigure('Free', time.freeMinutes),
    ],
    estimates:
      estimate > 0
        ? `${formatMinutes(estimate)} a week of estimated effort has no time plan yet.`
        : null,
    conflicts: time.conflicts.map((conflict) => ({
      label: CONFLICT_LABELS[conflict.type],
      message: conflict.message,
    })),
  };
}
