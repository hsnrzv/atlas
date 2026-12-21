import { Component, inject, signal } from '@angular/core';
import {
  FormField,
  form,
  maxLength,
  required,
  submit,
  type FieldTree,
  type ValidationError,
} from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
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
import { firstValueFrom } from 'rxjs';
import type { Scenario, ScenarioDraft } from '../../../../core/models/finance';
import type { FormSaveError } from '../../../../shared/ui/node-form-dialog/node-form-dialog';

export interface ScenarioImpactOption {
  readonly id: string;
  readonly label: string;
}

export interface ScenarioDialogData {
  /** The scenario to edit; `null` adds one. */
  readonly scenario: Scenario | null;
  /** Impacts the owner can pick; realised ones are left out. */
  readonly impacts: readonly ScenarioImpactOption[];
  save(draft: ScenarioDraft): Promise<FormSaveError | null>;
}

interface ScenarioModel {
  name: string;
  notes: string;
  impactIds: string[];
}

const NAME_MAX = 200;
const NOTES_MAX = 4000;

/**
 * Add or edit a scenario (F6-5): a named "what if" with the owner's assumptions and the planned impacts it includes.
 * Impacts of the scenario that cannot be picked any more (realised) are kept as they are.
 */
@Component({
  selector: 'atlas-scenario-dialog',
  imports: [
    FormField,
    MatButton,
    MatCheckbox,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
  ],
  templateUrl: './scenario-dialog.html',
  styleUrl: './scenario-dialog.scss',
})
export class AtlasScenarioDialog {
  protected readonly data = inject<ScenarioDialogData>(MAT_DIALOG_DATA);
  private readonly ref = inject<MatDialogRef<AtlasScenarioDialog, boolean>>(MatDialogRef);

  protected readonly saving = signal(false);
  protected readonly formError = signal<string | null>(null);
  protected readonly model = signal<ScenarioModel>({
    name: this.data.scenario?.name ?? '',
    notes: this.data.scenario?.assumptionNotes ?? '',
    impactIds: [...(this.data.scenario?.impactIds ?? [])],
  });
  protected readonly scenario = form(this.model, (path) => {
    required(path.name, { message: 'Enter a name, for example Move to Munich.' });
    maxLength(path.name, NAME_MAX, { message: `Keep the name under ${NAME_MAX} characters.` });
    maxLength(path.notes, NOTES_MAX, { message: `Keep notes under ${NOTES_MAX} characters.` });
  });

  protected heading(): string {
    return this.data.scenario ? 'Edit scenario' : 'New scenario';
  }

  protected error(field: FieldTree<string>): string | null {
    const state = field();
    return state.touched() && state.invalid() ? (state.errors()[0]?.message ?? null) : null;
  }

  protected included(id: string): boolean {
    return this.model().impactIds.includes(id);
  }

  protected toggle(id: string, checked: boolean): void {
    this.model.update((model) => ({
      ...model,
      impactIds: checked
        ? [...model.impactIds.filter((item) => item !== id), id]
        : model.impactIds.filter((item) => item !== id),
    }));
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.formError.set(null);
    await submit(this.scenario, {
      action: async () => {
        this.saving.set(true);
        const value = this.model();
        const failure = await this.data
          .save({
            name: value.name.trim(),
            assumptionNotes: value.notes.trim() || null,
            impactIds: value.impactIds,
          })
          .finally(() => this.saving.set(false));
        if (!failure) {
          this.ref.close(true);
          return undefined;
        }
        this.formError.set(failure.message);
        return this.fieldErrors(failure);
      },
    });
  }

  private fieldErrors(failure: FormSaveError): ValidationError.WithFieldTree[] {
    const fields: Record<string, FieldTree<string>> = {
      name: this.scenario.name,
      assumptionNotes: this.scenario.notes,
    };
    return Object.entries(failure.fieldErrors)
      .filter(([name]) => fields[name])
      .map(([name, message]) => ({ fieldTree: fields[name], kind: 'server', message }));
  }
}

/** Opens the form; resolves `true` after a successful save. */
export async function openScenarioDialog(
  dialog: MatDialog,
  data: ScenarioDialogData,
): Promise<boolean> {
  const ref = dialog.open<AtlasScenarioDialog, ScenarioDialogData, boolean>(AtlasScenarioDialog, {
    data,
    width: 'var(--layout-dialog-width)',
    maxWidth: '100vw',
    autoFocus: 'first-tabbable',
  });
  return (await firstValueFrom(ref.afterClosed())) === true;
}
