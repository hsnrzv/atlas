import type { FieldTree, ValidationError } from '@angular/forms/signals';
import type { Weekday } from '../../../core/models/capacity';
import type { FormSaveError } from '../../../shared/ui/node-form-dialog/node-form-dialog';
import { formatMinutes } from '../../../shared/utils/finance-format';

/** Shared bits of the Time dialogs: minutes are typed as whole numbers and sent as is. */

export const WEEKDAY_LABELS: Readonly<Record<Weekday, string>> = {
  MONDAY: 'Monday',
  TUESDAY: 'Tuesday',
  WEDNESDAY: 'Wednesday',
  THURSDAY: 'Thursday',
  FRIDAY: 'Friday',
  SATURDAY: 'Saturday',
  SUNDAY: 'Sunday',
};

export const WHOLE_MINUTES = /^\d+$/;
export const MINUTES_MESSAGE = 'Enter whole minutes, for example 90.';

export const optionalText = (value: string): string | null => value.trim() || null;

/** "= 1 h 30 min" under a minutes field once it holds whole minutes. */
export function minutesHint(value: string): string {
  return WHOLE_MINUTES.test(value.trim()) ? `= ${formatMinutes(Number(value))}` : 'In minutes';
}

/** The first message of a touched, invalid field. */
export function fieldError(field: FieldTree<string>): string | null {
  const state = field();
  return state.touched() && state.invalid() ? (state.errors()[0]?.message ?? null) : null;
}

/**
 * Problem Details field errors onto form fields. A backend name matches a field key exactly or as its last segments,
 * so `entries[0].totalMinutes` lands on `totalMinutes`.
 */
export function serverErrors(
  failure: FormSaveError,
  fields: Readonly<Record<string, FieldTree<unknown>>>,
): ValidationError.WithFieldTree[] {
  return Object.entries(failure.fieldErrors).flatMap(([name, message]) => {
    const key = Object.keys(fields).find((field) => name === field || name.endsWith(`.${field}`));
    return key ? [{ fieldTree: fields[key], kind: 'server', message }] : [];
  });
}
