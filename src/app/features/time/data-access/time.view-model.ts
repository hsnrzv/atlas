import {
  WEEKDAYS,
  type AvailabilityEntry,
  type CapacityCommitment,
  type CapacitySummary,
  type TimePlanEntry,
} from '../../../core/models/capacity';
import type { GoalNode } from '../../../core/models/goal-node';
import type { IsoDate } from '../../../core/models/planned-date';
import { CONFLICT_LABELS, formatMinutes } from '../../../shared/utils/finance-format';
import { WEEKDAY_LABELS } from '../components/time-form';
import type { TimeFigureVm, WeekSummaryVm } from '../components/week-summary/week-summary';

/** Time view models (F6-6): formatting only; every total and conflict comes from the backend. */

export interface TimeLineVm<T> {
  readonly key: string;
  readonly title: string;
  readonly detail: string;
  readonly notes: string | null;
  readonly item: T;
}

/** The ISO day `days` after `date` (calendar arithmetic for week navigation, not a time figure). */
export function shiftDays(date: IsoDate, days: number): IsoDate {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

export function dayText(date: IsoDate, locale: string): string {
  const day = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(day.getTime())
    ? date
    : new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(day);
}

function periodText(from: IsoDate, to: IsoDate | null, locale: string): string {
  return to ? `${dayText(from, locale)} – ${dayText(to, locale)}` : `From ${dayText(from, locale)}`;
}

const minutesText = (minutes: number | null): string =>
  minutes === null ? 'Not set' : formatMinutes(minutes);

function figure(label: string, minutes: number | null): TimeFigureVm {
  return { label, value: minutesText(minutes), negative: minutes !== null && minutes < 0 };
}

export function toWeekSummaryVm(summary: CapacitySummary, locale: string): WeekSummaryVm {
  const availability = summary.availability;
  return {
    title: `Week of ${dayText(summary.weekStart, locale)} – ${dayText(summary.weekEnd, locale)}`,
    availability: availability
      ? `${availability.mode === 'WEEKLY_TOTAL' ? 'Weekly total' : 'Per weekday'} availability, set from ${dayText(availability.effectiveFrom, locale)}.`
      : 'No availability is set for this week.',
    figures: [
      figure('Available', summary.availableMinutes),
      figure('Commitments', summary.committedMinutes),
      figure('Planned for Destinations', summary.plannedMinutes),
      figure('Free', summary.freeMinutes),
    ],
    commitments: summary.commitments.map((item) => ({
      key: item.commitmentId,
      title: item.title,
      value: formatMinutes(item.minutes),
    })),
    plans: summary.plans.map((item, index) => ({
      key: `${item.goalId}:${item.nodeId ?? ''}:${index}`,
      title: item.nodeTitle ? `${item.goalTitle} · ${item.nodeTitle}` : item.goalTitle,
      value: formatMinutes(item.minutesPerWeek),
    })),
    estimates: summary.unplannedEstimates.map((item) => ({
      key: item.goalId,
      title: item.goalTitle,
      value: formatMinutes(item.expectedWeeklyEffortMinutes),
    })),
    conflicts: summary.conflicts.map((conflict) => ({
      label: CONFLICT_LABELS[conflict.type],
      message: conflict.message,
    })),
  };
}

export function availabilityLines(
  entries: readonly AvailabilityEntry[],
  locale: string,
): TimeLineVm<AvailabilityEntry>[] {
  return entries.map((entry) => ({
    key: entry.effectiveFrom,
    title: `From ${dayText(entry.effectiveFrom, locale)}`,
    detail:
      entry.mode === 'WEEKLY_TOTAL'
        ? `${minutesText(entry.totalMinutes)} a week`
        : WEEKDAYS.map(
            (day) =>
              `${WEEKDAY_LABELS[day].slice(0, 3)} ${minutesText(entry.weekdayMinutes?.[day] ?? null)}`,
          ).join(' · '),
    notes: null,
    item: entry,
  }));
}

export function commitmentLines(
  commitments: readonly CapacityCommitment[],
  locale: string,
): TimeLineVm<CapacityCommitment>[] {
  return commitments.map((commitment) => {
    const when =
      commitment.recurrence === 'ONE_TIME'
        ? 'One time'
        : commitment.dayOfWeek
          ? `Every ${WEEKDAY_LABELS[commitment.dayOfWeek]}`
          : 'Every week';
    return {
      key: commitment.id,
      title: commitment.title,
      detail: `${when} · ${formatMinutes(commitment.minutes)} · ${periodText(commitment.effectiveFrom, commitment.effectiveTo, locale)}`,
      notes: commitment.notes,
      item: commitment,
    };
  });
}

const NODE_KIND: Readonly<Record<GoalNode['nodeType'], string>> = {
  MILESTONE: 'Waypoint',
  CHECKPOINT: 'Waypoint',
  TASK: 'Step',
};

export function nodeOptions(nodes: readonly GoalNode[]): { id: string; label: string }[] {
  return nodes.map((node) => ({
    id: node.id,
    label: `${NODE_KIND[node.nodeType]} · ${node.title}`,
  }));
}

export function planLines(
  entries: readonly TimePlanEntry[],
  nodes: readonly GoalNode[],
  locale: string,
): TimeLineVm<TimePlanEntry>[] {
  return entries.map((entry, index) => {
    const node = entry.nodeId ? nodes.find((item) => item.id === entry.nodeId) : null;
    return {
      key: `${entry.nodeId ?? ''}:${entry.periodFrom}:${index}`,
      title: entry.nodeId
        ? node
          ? `${NODE_KIND[node.nodeType]} · ${node.title}`
          : 'A Waypoint or Step no longer in the plan'
        : 'The whole Destination',
      detail: `${formatMinutes(entry.minutesPerWeek)} a week · ${periodText(entry.periodFrom, entry.periodTo, locale)}`,
      notes: entry.notes,
      item: entry,
    };
  });
}
