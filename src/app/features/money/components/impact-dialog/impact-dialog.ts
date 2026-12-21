import { Component, computed, inject, signal } from '@angular/core';
import {
  FormField,
  form,
  maxLength,
  required,
  submit,
  validate,
  type FieldTree,
  type ValidationError,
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
import type {
  EditableImpactState,
  GoalImpact,
  GoalImpactDraft,
  GoalImpactPatch,
  ImpactCategory,
  ImpactFrequency,
} from '../../../../core/models/finance';
import { amountRules, currencyRules } from '../../../../shared/forms/money';
import {
  fromPlannedDate,
  plannedDateRules,
  toPlannedDate,
  type PlannedDateModel,
} from '../../../../shared/forms/planned-date';
import type { FormSaveError } from '../../../../shared/ui/node-form-dialog/node-form-dialog';
import { AtlasPlannedDateFields } from '../../../../shared/ui/planned-date-fields/planned-date-fields';
import {
  BASELINE_FREQUENCIES,
  EXPENSE_CATEGORY_LABELS,
  FREQUENCY_LABELS,
  IMPACT_CATEGORY_LABELS,
  IMPACT_STATE_LABELS,
  INCOME_KIND_LABELS,
  SAVING_CATEGORY_LABELS,
  labelOptions,
} from '../../../../shared/utils/finance-format';

export interface ImpactGoalOption {
  readonly id: string;
  readonly title: string;
}

export interface ImpactDialogData {
  /** The impact to edit; `null` adds one. */
  readonly impact: GoalImpact | null;
  /** Destinations a new impact can belong to. */
  readonly goals: readonly ImpactGoalOption[];
  readonly goalId?: string;
  readonly defaultCurrency: string;
  save(draft: GoalImpactDraft): Promise<FormSaveError | null>;
}

export interface ImpactModel {
  goalId: string;
  title: string;
  category: ImpactCategory;
  state: EditableImpactState;
  amount: string;
  currency: string;
  frequency: ImpactFrequency;
  effectiveFrom: PlannedDateModel;
  effectiveTo: PlannedDateModel;
  accountCategory: string;
  low: string;
  high: string;
  notes: string;
}

interface Option<K extends string = string> {
  readonly value: K;
  readonly label: string;
}

const TITLE_MAX = 200;
const NOTES_MAX = 2000;
const text = (value: string): string | null => value.trim() || null;

const STATE_OPTIONS: readonly Option<EditableImpactState>[] = labelOptions(
  IMPACT_STATE_LABELS,
).filter((option): option is Option<EditableImpactState> => option.value !== 'REALIZED');

/** The baseline categories a realised impact can use (backend `GoalImpactRules`); none for the rest. */
const ACCOUNT_OPTIONS: Readonly<Record<ImpactCategory, readonly Option[]>> = {
  INCOME: labelOptions(INCOME_KIND_LABELS),
  EXPENSE: labelOptions(EXPENSE_CATEGORY_LABELS),
  DEBT_SERVICE: labelOptions(EXPENSE_CATEGORY_LABELS),
  SAVINGS: labelOptions(SAVING_CATEGORY_LABELS),
  ASSET: labelOptions(SAVING_CATEGORY_LABELS),
  LIABILITY: [],
  ONE_TIME_COST: [],
};

/** One-time costs, assets and liabilities happen once; a custom schedule stays only while the impact has one. */
export function frequencyOptions(
  category: ImpactCategory,
  current: ImpactFrequency | null,
): readonly Option<ImpactFrequency>[] {
  const values: ImpactFrequency[] =
    category === 'ASSET' || category === 'LIABILITY' || category === 'ONE_TIME_COST'
      ? ['ONE_TIME']
      : [...BASELINE_FREQUENCIES];
  if (current === 'CUSTOM' && category !== 'ASSET' && category !== 'LIABILITY') {
    values.push('CUSTOM');
  }
  return values.map((value) => ({ value, label: FREQUENCY_LABELS[value] }));
}

function nextMonth(): string {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-01`;
}

export function toImpactModel(data: ImpactDialogData): ImpactModel {
  const impact = data.impact;
  return {
    goalId: impact?.goalId ?? data.goalId ?? '',
    title: impact?.title ?? '',
    category: impact?.category ?? 'EXPENSE',
    state: impact && impact.state !== 'REALIZED' ? impact.state : 'PLANNED',
    amount: impact?.money.amount ?? '',
    currency: impact?.money.currency ?? data.defaultCurrency,
    frequency: impact?.frequency ?? 'MONTHLY',
    effectiveFrom: impact
      ? fromPlannedDate(impact.effectiveFrom)
      : { precision: 'MONTH', date: nextMonth() },
    effectiveTo: fromPlannedDate(impact?.effectiveTo ?? null),
    accountCategory: impact?.accountCategory ?? '',
    low: impact?.confidence?.low.amount ?? '',
    high: impact?.confidence?.high.amount ?? '',
    notes: impact?.notes ?? '',
  };
}

/** The impact to send; a stale baseline category (from another impact category) is dropped. */
export function toImpactDraft(model: ImpactModel): GoalImpactDraft {
  const currency = model.currency.trim().toUpperCase();
  const money = (amount: string) => ({ amount: amount.trim(), currency });
  const account = ACCOUNT_OPTIONS[model.category].some(
    (option) => option.value === model.accountCategory,
  );
  return {
    goalId: model.goalId,
    title: model.title.trim(),
    category: model.category,
    state: model.state,
    money: money(model.amount),
    confidence:
      model.low.trim() && model.high.trim()
        ? { low: money(model.low), high: money(model.high) }
        : null,
    frequency: model.frequency,
    effectiveFrom: toPlannedDate(model.effectiveFrom)!,
    effectiveTo: toPlannedDate(model.effectiveTo),
    notes: text(model.notes),
    accountCategory: account ? model.accountCategory : null,
  };
}

/** Every editable field, so a cleared field is cleared; a custom schedule is dropped with its frequency. */
export function toImpactPatch(impact: GoalImpact, draft: GoalImpactDraft): GoalImpactPatch {
  const patch: GoalImpactPatch = {
    title: draft.title,
    category: draft.category,
    state: draft.state,
    money: draft.money,
    confidence: draft.confidence,
    frequency: draft.frequency,
    effectiveFrom: draft.effectiveFrom,
    effectiveTo: draft.effectiveTo,
    notes: draft.notes,
    accountCategory: draft.accountCategory,
  };
  return draft.frequency !== 'CUSTOM' && impact.schedule.length > 0
    ? { ...patch, schedule: null }
    : patch;
}

/**
 * Add or edit a Destination's money impact (F6-4): what reaching it costs or brings, from when, and how sure the
 * owner is. Amounts stay the decimals typed; the backend checks the rules and the currency's decimals.
 */
@Component({
  selector: 'atlas-impact-dialog',
  imports: [
    AtlasPlannedDateFields,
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
  templateUrl: './impact-dialog.html',
  styleUrl: './impact-dialog.scss',
})
export class AtlasImpactDialog {
  protected readonly data = inject<ImpactDialogData>(MAT_DIALOG_DATA);
  private readonly ref = inject<MatDialogRef<AtlasImpactDialog, boolean>>(MatDialogRef);

  protected readonly categoryOptions = labelOptions(IMPACT_CATEGORY_LABELS);
  protected readonly stateOptions = STATE_OPTIONS;
  protected readonly saving = signal(false);
  protected readonly formError = signal<string | null>(null);
  protected readonly model = signal<ImpactModel>(toImpactModel(this.data));
  protected readonly frequencies = computed(() =>
    frequencyOptions(this.model().category, this.data.impact?.frequency ?? null),
  );
  protected readonly accountOptions = computed(() => ACCOUNT_OPTIONS[this.model().category]);
  protected readonly scheduleCount = this.data.impact?.schedule.length ?? 0;

  protected readonly impact = form(this.model, (path) => {
    required(path.goalId, {
      when: () => !this.data.impact,
      message: 'Choose the Destination this belongs to.',
    });
    required(path.title, { message: 'Enter a name, for example Course fees.' });
    maxLength(path.title, TITLE_MAX, { message: `Keep the name under ${TITLE_MAX} characters.` });
    amountRules(path.amount, { required: true });
    currencyRules(path.currency);
    validate(path.frequency, ({ value, valueOf }) =>
      frequencyOptions(valueOf(path.category), this.data.impact?.frequency ?? null).some(
        (option) => option.value === value(),
      )
        ? null
        : { kind: 'frequency', message: 'This kind of impact happens once. Choose One time.' },
    );
    required(path.effectiveFrom.precision, { message: 'Choose when it starts.' });
    plannedDateRules(path.effectiveFrom);
    plannedDateRules(path.effectiveTo);
    amountRules(path.low);
    amountRules(path.high);
    validate(path.high, ({ value, valueOf }) =>
      !value().trim() !== !valueOf(path.low).trim()
        ? { kind: 'range', message: 'Enter both the lowest and the highest likely amount.' }
        : null,
    );
    maxLength(path.notes, NOTES_MAX, { message: `Keep notes under ${NOTES_MAX} characters.` });
  });

  protected heading(): string {
    return this.data.impact ? 'Edit money impact' : 'Add money impact';
  }

  protected error(field: FieldTree<unknown>): string | null {
    const state = field();
    return state.touched() && state.invalid() ? (state.errors()[0]?.message ?? null) : null;
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.formError.set(null);
    await submit(this.impact, {
      action: async () => {
        this.saving.set(true);
        const failure = await this.data
          .save(toImpactDraft(this.model()))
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
    const field = (name: string): FieldTree<unknown> | null => {
      const [head] = name.split(/[.[]/);
      switch (head) {
        case 'goalId':
          return this.impact.goalId;
        case 'title':
          return this.impact.title;
        case 'category':
          return this.impact.category;
        case 'state':
          return this.impact.state;
        case 'money':
          return name.endsWith('currency') ? this.impact.currency : this.impact.amount;
        case 'frequency':
        case 'schedule':
          return this.impact.frequency;
        case 'effectiveFrom':
          return this.impact.effectiveFrom.date;
        case 'effectiveTo':
          return this.impact.effectiveTo.date;
        case 'accountCategory':
          return this.impact.accountCategory;
        case 'confidence':
          return name.includes('low') ? this.impact.low : this.impact.high;
        case 'notes':
          return this.impact.notes;
        default:
          return null;
      }
    };
    return Object.entries(failure.fieldErrors).flatMap(([name, message]) => {
      const fieldTree = field(name);
      return fieldTree ? [{ fieldTree, kind: 'server', message }] : [];
    });
  }
}

/** Opens the form; resolves `true` after a successful save. */
export async function openImpactDialog(
  dialog: MatDialog,
  data: ImpactDialogData,
): Promise<boolean> {
  const ref = dialog.open<AtlasImpactDialog, ImpactDialogData, boolean>(AtlasImpactDialog, {
    data,
    width: 'var(--layout-dialog-width)',
    maxWidth: '100vw',
    autoFocus: 'first-tabbable',
  });
  return (await firstValueFrom(ref.afterClosed())) === true;
}
