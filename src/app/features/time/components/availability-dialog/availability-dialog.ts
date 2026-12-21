import { Component, inject, signal } from '@angular/core';
import {
  applyWhen,
  form,
  FormField,
  pattern,
  required,
  submit,
  type FieldTree,
  type SchemaPathTree,
} from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { firstValueFrom } from 'rxjs';
import {
  WEEKDAYS,
  type AvailabilityEntry,
  type AvailabilityMode,
  type Weekday,
} from '../../../../core/models/capacity';
import type { FormSaveError } from '../../../../shared/ui/node-form-dialog/node-form-dialog';
import {
  fieldError,
  MINUTES_MESSAGE,
  minutesHint,
  serverErrors,
  WEEKDAY_LABELS,
  WHOLE_MINUTES,
} from '../time-form';

export interface AvailabilityDialogData {
  /** The entry to edit; `null` adds one. */
  readonly initial: AvailabilityEntry | null;
  save(entry: AvailabilityEntry): Promise<FormSaveError | null>;
}

interface AvailabilityModel {
  effectiveFrom: string;
  mode: AvailabilityMode;
  total: string;
  days: Record<Weekday, string>;
}

function minutesRules(path: SchemaPathTree<string>): void {
  required(path, { message: MINUTES_MESSAGE });
  pattern(path, WHOLE_MINUTES, { message: MINUTES_MESSAGE });
}

/** One availability entry (F6-6): from a date on, either a weekly total or minutes per weekday. */
@Component({
  selector: 'atlas-availability-dialog',
  imports: [
    FormField,
    MatButton,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
  ],
  templateUrl: './availability-dialog.html',
  styleUrl: './availability-dialog.scss',
})
export class AtlasAvailabilityDialog {
  protected readonly data = inject<AvailabilityDialogData>(MAT_DIALOG_DATA);
  private readonly ref = inject<MatDialogRef<AtlasAvailabilityDialog, boolean>>(MatDialogRef);

  protected readonly weekdays = WEEKDAYS;
  protected readonly labels = WEEKDAY_LABELS;
  protected readonly hint = minutesHint;
  protected readonly error = fieldError;
  protected readonly saving = signal(false);
  protected readonly formError = signal<string | null>(null);
  protected readonly model = signal<AvailabilityModel>(this.initialModel());
  protected readonly availability = form(this.model, (path) => {
    required(path.effectiveFrom, { message: 'Choose the first day.' });
    applyWhen(
      path,
      ({ value }) => value().mode === 'WEEKLY_TOTAL',
      (entry) => minutesRules(entry.total),
    );
    applyWhen(
      path,
      ({ value }) => value().mode === 'PER_WEEKDAY',
      (entry) => WEEKDAYS.forEach((day) => minutesRules(entry.days[day])),
    );
  });

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.formError.set(null);
    await submit(this.availability, {
      action: async () => {
        this.saving.set(true);
        const failure = await this.data.save(this.entry()).finally(() => this.saving.set(false));
        if (!failure) {
          this.ref.close(true);
          return undefined;
        }
        this.formError.set(failure.message);
        const fields: Record<string, FieldTree<unknown>> = {
          effectiveFrom: this.availability.effectiveFrom,
          totalMinutes: this.availability.total,
          mode: this.availability.mode,
        };
        for (const day of WEEKDAYS) {
          fields[`weekdayMinutes.${day}`] = this.availability.days[day];
        }
        return serverErrors(failure, fields);
      },
    });
  }

  private entry(): AvailabilityEntry {
    const { effectiveFrom, mode, total, days } = this.model();
    const weekly = mode === 'WEEKLY_TOTAL';
    return {
      effectiveFrom,
      mode,
      totalMinutes: weekly ? Number(total) : null,
      weekdayMinutes: weekly
        ? null
        : Object.fromEntries(WEEKDAYS.map((day) => [day, Number(days[day])])),
    };
  }

  private initialModel(): AvailabilityModel {
    const entry = this.data.initial;
    const days = Object.fromEntries(
      WEEKDAYS.map((day) => [day, String(entry?.weekdayMinutes?.[day] ?? 0)]),
    ) as Record<Weekday, string>;
    return {
      effectiveFrom: entry?.effectiveFrom ?? '',
      mode: entry?.mode ?? 'WEEKLY_TOTAL',
      total: entry?.totalMinutes == null ? '' : String(entry.totalMinutes),
      days,
    };
  }
}

/** Opens the form; resolves `true` after a successful save. */
export async function openAvailabilityDialog(
  dialog: MatDialog,
  data: AvailabilityDialogData,
): Promise<boolean> {
  const ref = dialog.open<AtlasAvailabilityDialog, AvailabilityDialogData, boolean>(
    AtlasAvailabilityDialog,
    { data, width: 'var(--layout-dialog-width)', maxWidth: '100vw', autoFocus: 'first-tabbable' },
  );
  return (await firstValueFrom(ref.afterClosed())) === true;
}
