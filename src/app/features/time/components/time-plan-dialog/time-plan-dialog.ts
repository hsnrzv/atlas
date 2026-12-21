import { Component, inject, signal } from '@angular/core';
import { form, FormField, maxLength, pattern, required, submit } from '@angular/forms/signals';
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
import type { TimePlanEntry } from '../../../../core/models/capacity';
import type { FormSaveError } from '../../../../shared/ui/node-form-dialog/node-form-dialog';
import {
  fieldError,
  MINUTES_MESSAGE,
  minutesHint,
  optionalText,
  serverErrors,
  WHOLE_MINUTES,
} from '../time-form';

export interface TimePlanDialogData {
  readonly goalTitle: string;
  /** Waypoints and Steps of the Destination, labelled for the select. */
  readonly nodeOptions: readonly { readonly id: string; readonly label: string }[];
  /** The entry to edit; `null` adds one. */
  readonly initial: TimePlanEntry | null;
  save(entry: TimePlanEntry): Promise<FormSaveError | null>;
}

interface TimePlanModel {
  /** '' plans time for the whole Destination. */
  nodeId: string;
  minutes: string;
  periodFrom: string;
  periodTo: string;
  notes: string;
}

const NOTES_MAX = 2000;

/** Weekly time for a Destination, or for one of its Waypoints or Steps (F6-6). */
@Component({
  selector: 'atlas-time-plan-dialog',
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
  templateUrl: './time-plan-dialog.html',
  styleUrl: './time-plan-dialog.scss',
})
export class AtlasTimePlanDialog {
  protected readonly data = inject<TimePlanDialogData>(MAT_DIALOG_DATA);
  private readonly ref = inject<MatDialogRef<AtlasTimePlanDialog, boolean>>(MatDialogRef);

  protected readonly hint = minutesHint;
  protected readonly error = fieldError;
  protected readonly saving = signal(false);
  protected readonly formError = signal<string | null>(null);
  protected readonly model = signal<TimePlanModel>({
    nodeId: this.data.initial?.nodeId ?? '',
    minutes: this.data.initial ? String(this.data.initial.minutesPerWeek) : '',
    periodFrom: this.data.initial?.periodFrom ?? '',
    periodTo: this.data.initial?.periodTo ?? '',
    notes: this.data.initial?.notes ?? '',
  });
  protected readonly plan = form(this.model, (path) => {
    required(path.minutes, { message: MINUTES_MESSAGE });
    pattern(path.minutes, WHOLE_MINUTES, { message: MINUTES_MESSAGE });
    required(path.periodFrom, { message: 'Choose the first day.' });
    maxLength(path.notes, NOTES_MAX, { message: `Keep this under ${NOTES_MAX} characters.` });
  });

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.formError.set(null);
    await submit(this.plan, {
      action: async () => {
        this.saving.set(true);
        const value = this.model();
        const failure = await this.data
          .save({
            nodeId: value.nodeId || null,
            minutesPerWeek: Number(value.minutes),
            periodFrom: value.periodFrom,
            periodTo: value.periodTo || null,
            notes: optionalText(value.notes),
          })
          .finally(() => this.saving.set(false));
        if (!failure) {
          this.ref.close(true);
          return undefined;
        }
        this.formError.set(failure.message);
        return serverErrors(failure, {
          nodeId: this.plan.nodeId,
          minutesPerWeek: this.plan.minutes,
          periodFrom: this.plan.periodFrom,
          periodTo: this.plan.periodTo,
          notes: this.plan.notes,
        });
      },
    });
  }
}

/** Opens the form; resolves `true` after a successful save. */
export async function openTimePlanDialog(
  dialog: MatDialog,
  data: TimePlanDialogData,
): Promise<boolean> {
  const ref = dialog.open<AtlasTimePlanDialog, TimePlanDialogData, boolean>(AtlasTimePlanDialog, {
    data,
    width: 'var(--layout-dialog-width)',
    maxWidth: '100vw',
    autoFocus: 'first-tabbable',
  });
  return (await firstValueFrom(ref.afterClosed())) === true;
}
