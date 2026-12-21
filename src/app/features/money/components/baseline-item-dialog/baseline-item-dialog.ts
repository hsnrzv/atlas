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
  MatDialogTitle,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { firstValueFrom } from 'rxjs';
import type {
  BaselineFrequency,
  Expense,
  ExpenseInput,
  IncomeBasis,
  IncomeSource,
  IncomeSourceInput,
  SavingKind,
  SavingPosition,
  SavingPositionInput,
} from '../../../../core/models/finance';
import { amountRules, currencyRules } from '../../../../shared/forms/money';
import type { FormSaveError } from '../../../../shared/ui/node-form-dialog/node-form-dialog';
import {
  BASELINE_FREQUENCIES,
  EXPENSE_CATEGORY_LABELS,
  FREQUENCY_LABELS,
  INCOME_BASIS_LABELS,
  INCOME_KIND_LABELS,
  SAVING_CATEGORY_LABELS,
  SAVING_KIND_LABELS,
  labelOptions,
} from '../../../../shared/utils/finance-format';

/** The three baseline lists, by their UI name. */
export type BaselineKind = 'income' | 'expense' | 'saving';
export type BaselineItem = IncomeSource | Expense | SavingPosition;
export type BaselineItemInput = IncomeSourceInput | ExpenseInput | SavingPositionInput;

export interface BaselineItemDialogData {
  readonly kind: BaselineKind;
  /** The item to edit; `null` adds one. */
  readonly item: BaselineItem | null;
  readonly defaultCurrency: string;
  save(item: BaselineItemInput): Promise<FormSaveError | null>;
}

export interface BaselineItemModel {
  name: string;
  category: string;
  basis: IncomeBasis;
  savingKind: SavingKind;
  amount: string;
  currency: string;
  frequency: BaselineFrequency;
  effectiveFrom: string;
  effectiveTo: string;
  valuationDate: string;
  notes: string;
}

const NAME_MAX = 200;
const NOTES_MAX = 2000;
const text = (value: string): string | null => value.trim() || null;

const HEADINGS: Record<BaselineKind, { add: string; edit: string }> = {
  income: { add: 'Add income', edit: 'Edit income' },
  expense: { add: 'Add expense', edit: 'Edit expense' },
  saving: { add: 'Add saving or investment', edit: 'Edit saving or investment' },
};

const CATEGORY_OPTIONS: Record<BaselineKind, readonly { value: string; label: string }[]> = {
  income: labelOptions(INCOME_KIND_LABELS),
  expense: labelOptions(EXPENSE_CATEGORY_LABELS),
  saving: labelOptions(SAVING_CATEGORY_LABELS),
};

function today(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function toBaselineItemModel(
  kind: BaselineKind,
  item: BaselineItem | null,
  defaultCurrency: string,
): BaselineItemModel {
  const income = kind === 'income' ? (item as IncomeSource | null) : null;
  const saving = kind === 'saving' ? (item as SavingPosition | null) : null;
  return {
    name: item?.name ?? '',
    category:
      (income ? income.kind : (item as Expense | SavingPosition | null)?.category) ?? 'OTHER',
    basis: income?.basis ?? 'UNKNOWN',
    savingKind: saving?.kind ?? 'CONTRIBUTION',
    amount: item?.money.amount ?? '',
    currency: item?.money.currency ?? defaultCurrency,
    frequency: item?.frequency ?? 'MONTHLY',
    effectiveFrom: item?.effectiveFrom ?? (item ? '' : today()),
    effectiveTo: item?.effectiveTo ?? '',
    valuationDate: saving?.valuationDate ?? (item ? '' : today()),
    notes: item?.notes ?? '',
  };
}

/** The item to send; a balance carries a valuation date, everything else recurs from a start date. */
export function toBaselineItemInput(
  kind: BaselineKind,
  id: string | null,
  model: BaselineItemModel,
): BaselineItemInput {
  const money = { amount: model.amount.trim(), currency: model.currency.trim().toUpperCase() };
  const recurring = {
    frequency: model.frequency,
    effectiveFrom: model.effectiveFrom,
    effectiveTo: model.effectiveTo || null,
  };
  const common = { id, money, notes: text(model.notes) };
  switch (kind) {
    case 'income':
      return {
        ...common,
        ...recurring,
        name: model.name.trim(),
        kind: model.category as IncomeSourceInput['kind'],
        basis: model.basis,
      };
    case 'expense':
      return {
        ...common,
        ...recurring,
        name: text(model.name),
        category: model.category as ExpenseInput['category'],
      };
    case 'saving':
      return {
        ...common,
        name: text(model.name),
        category: model.category as SavingPositionInput['category'],
        kind: model.savingKind,
        ...(model.savingKind === 'BALANCE'
          ? {
              frequency: null,
              effectiveFrom: null,
              effectiveTo: null,
              valuationDate: model.valuationDate,
            }
          : { ...recurring, valuationDate: null }),
      };
  }
}

/**
 * Add or edit one baseline item (F6-4): income, an expense, or a saving or investment. The page sends the whole
 * baseline with this item; amounts stay the decimals the owner typed.
 */
@Component({
  selector: 'atlas-baseline-item-dialog',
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
  templateUrl: './baseline-item-dialog.html',
  styleUrl: './baseline-item-dialog.scss',
})
export class AtlasBaselineItemDialog {
  protected readonly data = inject<BaselineItemDialogData>(MAT_DIALOG_DATA);
  private readonly ref = inject<MatDialogRef<AtlasBaselineItemDialog, boolean>>(MatDialogRef);

  protected readonly kind = this.data.kind;
  protected readonly categoryOptions = CATEGORY_OPTIONS[this.kind];
  protected readonly basisOptions = labelOptions(INCOME_BASIS_LABELS);
  protected readonly savingKindOptions = labelOptions(SAVING_KIND_LABELS);
  protected readonly frequencyOptions = BASELINE_FREQUENCIES.map((value) => ({
    value,
    label: FREQUENCY_LABELS[value],
  }));
  protected readonly saving = signal(false);
  protected readonly formError = signal<string | null>(null);
  protected readonly model = signal<BaselineItemModel>(
    toBaselineItemModel(this.kind, this.data.item, this.data.defaultCurrency),
  );
  protected readonly balance = computed(
    () => this.kind === 'saving' && this.model().savingKind === 'BALANCE',
  );
  protected readonly item = form(this.model, (path) => {
    const recurring = () => !(this.kind === 'saving' && this.model().savingKind === 'BALANCE');
    required(path.name, {
      when: () => this.kind === 'income',
      message: 'Enter a name, for example Salary.',
    });
    maxLength(path.name, NAME_MAX, { message: `Keep the name under ${NAME_MAX} characters.` });
    amountRules(path.amount, { required: true });
    currencyRules(path.currency);
    required(path.effectiveFrom, { when: recurring, message: 'Choose the day it starts.' });
    required(path.valuationDate, {
      when: () => !recurring(),
      message: 'Choose the day the balance is from.',
    });
    validate(path.effectiveTo, ({ value, valueOf }) => {
      const from = valueOf(path.effectiveFrom);
      return value() && from && value() < from
        ? { kind: 'order', message: 'The end can’t be before the start.' }
        : null;
    });
    maxLength(path.notes, NOTES_MAX, { message: `Keep notes under ${NOTES_MAX} characters.` });
  });

  protected heading(): string {
    const headings = HEADINGS[this.kind];
    return this.data.item ? headings.edit : headings.add;
  }

  protected error(field: FieldTree<string>): string | null {
    const state = field();
    return state.touched() && state.invalid() ? (state.errors()[0]?.message ?? null) : null;
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.formError.set(null);
    await submit(this.item, {
      action: async () => {
        this.saving.set(true);
        const failure = await this.data
          .save(toBaselineItemInput(this.kind, this.data.item?.id ?? null, this.model()))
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
      name: this.item.name,
      kind: this.kind === 'saving' ? this.item.savingKind : this.item.category,
      category: this.item.category,
      'money.amount': this.item.amount,
      'money.currency': this.item.currency,
      money: this.item.amount,
      effectiveFrom: this.item.effectiveFrom,
      effectiveTo: this.item.effectiveTo,
      valuationDate: this.item.valuationDate,
      notes: this.item.notes,
    };
    return Object.entries(failure.fieldErrors)
      .filter(([name]) => fields[name])
      .map(([name, message]) => ({ fieldTree: fields[name], kind: 'server', message }));
  }
}

/** Opens the form; resolves `true` after a successful save. */
export async function openBaselineItemDialog(
  dialog: MatDialog,
  data: BaselineItemDialogData,
): Promise<boolean> {
  const ref = dialog.open<AtlasBaselineItemDialog, BaselineItemDialogData, boolean>(
    AtlasBaselineItemDialog,
    { data, width: 'var(--layout-dialog-width)', maxWidth: '100vw', autoFocus: 'first-tabbable' },
  );
  return (await firstValueFrom(ref.afterClosed())) === true;
}
