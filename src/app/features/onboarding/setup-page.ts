import { Component, inject, signal, type OnInit } from '@angular/core';
import {
  FormField,
  form,
  pattern,
  required,
  submit,
  type FieldTree,
  type ValidationError,
} from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatChipListbox, MatChipOption, type MatChipListboxChange } from '@angular/material/chips';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import type { WriteFailure } from '../../core/data-access/data-error';
import type { IkigaiAreaKey } from '../../core/models/life-dimension';
import { LIFE_DIMENSIONS } from '../../shared/design-system/life-dimensions';
import { AtlasLogo } from '../../shared/brand/atlas-logo';
import { AtlasIcon } from '../../shared/icons/atlas-icon';
import { AtlasPlanAlert } from '../../shared/ui/plan-alert/plan-alert';
import { INCOME_BASIS_LABELS, labelOptions } from '../../shared/utils/finance-format';
import {
  EMPTY_MONEY_START,
  firstOfMonth,
  moneyStartField,
  toMoneyStartDraft,
  type MoneyStartModel,
} from './data-access/money-start';
import { OnboardingFlow } from './data-access/onboarding-flow';

/** A positive decimal as typed; the backend checks the currency's decimals and limits. */
const AMOUNT = /^\d+(\.\d+)?$/;
const AMOUNT_MESSAGE = 'Enter an amount such as 2500 or 2500.50.';

/**
 * Optional setup (F3-4, Figma page 14 `230:63378`): focus Life Dimensions, a deferred intention, the companion
 * preferences and, while the baseline is empty, rough monthly money figures (F6-3). Nothing is required.
 */
@Component({
  selector: 'atlas-setup-page',
  imports: [
    AtlasIcon,
    AtlasLogo,
    AtlasPlanAlert,
    FormField,
    MatButton,
    MatChipListbox,
    MatChipOption,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
    RouterLink,
  ],
  templateUrl: './setup-page.html',
  styleUrl: './setup-page.scss',
})
export class SetupPage implements OnInit {
  protected readonly flow = inject(OnboardingFlow);
  protected readonly dimensions = LIFE_DIMENSIONS;
  protected readonly selected = signal<readonly IkigaiAreaKey[]>([]);
  protected readonly basisOptions = labelOptions(INCOME_BASIS_LABELS);
  protected readonly moneyOpen = signal(false);
  protected readonly money = signal<MoneyStartModel>({ ...EMPTY_MONEY_START });
  protected readonly moneyForm = form(this.money, (path) => {
    required(path.currency, { message: 'Enter a currency code, for example EUR.' });
    pattern(path.currency, /^[A-Za-z]{3}$/, {
      message: 'Use a three-letter currency code, for example EUR.',
    });
    for (const amount of [path.income, path.expenses, path.savings]) {
      pattern(amount, AMOUNT, { message: AMOUNT_MESSAGE });
    }
  });

  ngOnInit(): void {
    void this.flow.checkMoneyStep();
  }

  protected select(change: MatChipListboxChange): void {
    this.selected.set(change.value as IkigaiAreaKey[]);
  }

  protected closeMoney(): void {
    this.moneyOpen.set(false);
    this.money.set({ ...EMPTY_MONEY_START });
    this.moneyForm().reset();
  }

  protected error<T>(field: FieldTree<T>): string | null {
    const state = field();
    return state.touched() && state.invalid() ? (state.errors()[0]?.message ?? null) : null;
  }

  protected async continue(): Promise<void> {
    const areaKeys = this.selected();
    const areas = areaKeys.length ? { areaKeys } : null;
    if (!(this.moneyOpen() && this.flow.moneyStepOffered())) {
      await this.flow.finish(areas);
      return;
    }
    await submit(this.moneyForm, {
      action: async () => {
        const draft = toMoneyStartDraft(this.money(), firstOfMonth(new Date()));
        const result = await this.flow.finish(areas, draft);
        return result ? this.serverErrors(result) : undefined;
      },
    });
  }

  private serverErrors(result: WriteFailure): ValidationError.WithFieldTree[] {
    return Object.entries(result.fieldErrors).flatMap(([path, message]) => {
      const field = moneyStartField(path);
      return field
        ? [{ fieldTree: this.moneyForm[field] as FieldTree<unknown>, kind: 'server', message }]
        : [];
    });
  }
}
