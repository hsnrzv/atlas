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
import {
  WEEKDAYS,
  type CapacityCommitmentDraft,
  type CommitmentRecurrence,
  type Weekday,
} from '../../../../core/models/capacity';
import type { FormSaveError } from '../../../../shared/ui/node-form-dialog/node-form-dialog';
import {
  fieldError,
  MINUTES_MESSAGE,
  minutesHint,
  optionalText,
  serverErrors,
  WEEKDAY_LABELS,
  WHOLE_MINUTES,
} from '../time-form';

export interface CommitmentDialogData {
  /** The commitment to edit; `null` adds one. */
  readonly initial: CapacityCommitmentDraft | null;
  save(draft: CapacityCommitmentDraft): Promise<FormSaveError | null>;
}

interface CommitmentModel {
  title: string;
  recurrence: CommitmentRecurrence;
  /** '' spreads a weekly commitment over the week. */
  dayOfWeek: Weekday | '';
  minutes: string;
  effectiveFrom: string;
  effectiveTo: string;
  notes: string;
}

const TITLE_MAX = 200;
const NOTES_MAX = 2000;

/** Fixed time that is not for Destinations, such as work, care or commuting (F6-6). */
@Component({
  selector: 'atlas-commitment-dialog',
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
  templateUrl: './commitment-dialog.html',
  styleUrl: './commitment-dialog.scss',
})
export class AtlasCommitmentDialog {
  protected readonly data = inject<CommitmentDialogData>(MAT_DIALOG_DATA);
  private readonly ref = inject<MatDialogRef<AtlasCommitmentDialog, boolean>>(MatDialogRef);

  protected readonly weekdays = WEEKDAYS;
  protected readonly labels = WEEKDAY_LABELS;
  protected readonly hint = minutesHint;
  protected readonly error = fieldError;
  protected readonly saving = signal(false);
  protected readonly formError = signal<string | null>(null);
  protected readonly model = signal<CommitmentModel>({
    title: this.data.initial?.title ?? '',
    recurrence: this.data.initial?.recurrence ?? 'WEEKLY',
    dayOfWeek: this.data.initial?.dayOfWeek ?? '',
    minutes: this.data.initial ? String(this.data.initial.minutes) : '',
    effectiveFrom: this.data.initial?.effectiveFrom ?? '',
    effectiveTo: this.data.initial?.effectiveTo ?? '',
    notes: this.data.initial?.notes ?? '',
  });
  protected readonly commitment = form(this.model, (path) => {
    required(path.title, { message: 'Enter a title.' });
    maxLength(path.title, TITLE_MAX, { message: `Keep the title under ${TITLE_MAX} characters.` });
    required(path.minutes, { message: MINUTES_MESSAGE });
    pattern(path.minutes, WHOLE_MINUTES, { message: MINUTES_MESSAGE });
    required(path.effectiveFrom, { message: 'Choose the first day.' });
    maxLength(path.notes, NOTES_MAX, { message: `Keep this under ${NOTES_MAX} characters.` });
  });

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.formError.set(null);
    await submit(this.commitment, {
      action: async () => {
        this.saving.set(true);
        const value = this.model();
        const failure = await this.data
          .save({
            title: value.title.trim(),
            recurrence: value.recurrence,
            dayOfWeek: value.recurrence === 'WEEKLY' ? value.dayOfWeek || null : null,
            minutes: Number(value.minutes),
            effectiveFrom: value.effectiveFrom,
            effectiveTo: value.effectiveTo || null,
            notes: optionalText(value.notes),
          })
          .finally(() => this.saving.set(false));
        if (!failure) {
          this.ref.close(true);
          return undefined;
        }
        this.formError.set(failure.message);
        return serverErrors(failure, {
          title: this.commitment.title,
          recurrence: this.commitment.recurrence,
          dayOfWeek: this.commitment.dayOfWeek,
          minutes: this.commitment.minutes,
          effectiveFrom: this.commitment.effectiveFrom,
          effectiveTo: this.commitment.effectiveTo,
          notes: this.commitment.notes,
        });
      },
    });
  }
}

/** Opens the form; resolves `true` after a successful save. */
export async function openCommitmentDialog(
  dialog: MatDialog,
  data: CommitmentDialogData,
): Promise<boolean> {
  const ref = dialog.open<AtlasCommitmentDialog, CommitmentDialogData, boolean>(
    AtlasCommitmentDialog,
    { data, width: 'var(--layout-dialog-width)', maxWidth: '100vw', autoFocus: 'first-tabbable' },
  );
  return (await firstValueFrom(ref.afterClosed())) === true;
}
