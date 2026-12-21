import { Component, computed, inject, LOCALE_ID, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import { DESTINATIONS, MONEY } from '../../core/layout/navigation';
import { openConfirm } from '../../shared/ui/confirm-dialog/confirm-dialog';
import { AtlasFeedbackState } from '../../shared/ui/feedback-state/feedback-state';
import { AtlasIconButton } from '../../shared/ui/icon-button/icon-button';
import { AtlasPageHeader } from '../../shared/ui/page-header/page-header';
import { AtlasToast } from '../../shared/ui/toast/atlas-toast';
import { keepHeadingFocus } from '../../shared/utils/heading-focus';
import {
  openBaselineItemDialog,
  type BaselineKind,
} from './components/baseline-item-dialog/baseline-item-dialog';
import { openImpactDialog, toImpactPatch } from './components/impact-dialog/impact-dialog';
import { AtlasMoneyNav } from './components/money-nav/money-nav';
import { MoneyStore } from './data-access/money.store';
import { toMoneyVm, type BaselineItemVm, type ImpactVm } from './data-access/money.view-model';

const SAVED: Record<BaselineKind, string> = {
  income: 'Income saved',
  expense: 'Expense saved',
  saving: 'Saving saved',
};

/**
 * Money (F6-4, API `finance`): the owner's baseline (income, expenses, savings and investments) and what each
 * Destination will cost or bring. Amounts are shown in their own currency and never converted or summed here.
 */
@Component({
  selector: 'atlas-money-page',
  imports: [
    AtlasFeedbackState,
    AtlasIconButton,
    AtlasMoneyNav,
    AtlasPageHeader,
    MatButton,
    RouterLink,
  ],
  templateUrl: './money-page.html',
  styleUrl: './money-page.scss',
})
export class MoneyPage {
  protected readonly title = MONEY.label;
  protected readonly destinationsLink = DESTINATIONS.path;
  protected readonly store = inject(MoneyStore);
  private readonly dialog = inject(MatDialog);
  private readonly toast = inject(AtlasToast);
  private readonly locale = inject(LOCALE_ID);

  protected readonly busy = signal<string | null>(null);
  protected readonly vm = computed(() => {
    const value = this.store.value();
    return value ? toMoneyVm(value.baseline, value.impacts, value.goals, this.locale) : null;
  });

  constructor() {
    this.store.enter();
    keepHeadingFocus(this.store.state);
  }

  protected async addItem(kind: BaselineKind): Promise<void> {
    const saved = await openBaselineItemDialog(this.dialog, {
      kind,
      item: null,
      defaultCurrency: this.vm()?.defaultCurrency ?? 'EUR',
      save: (item) => this.store.saveItem(kind, item),
    });
    if (saved) {
      this.toast.show(SAVED[kind]);
    }
  }

  protected async editItem(vm: BaselineItemVm): Promise<void> {
    const item = this.findItem(vm.kind, vm.id);
    if (!item) {
      return;
    }
    const saved = await openBaselineItemDialog(this.dialog, {
      kind: vm.kind,
      item,
      defaultCurrency: item.money.currency,
      save: (input) => this.store.saveItem(vm.kind, input),
    });
    if (saved) {
      this.toast.show(SAVED[vm.kind]);
    }
  }

  protected async removeItem(vm: BaselineItemVm): Promise<void> {
    const confirmed = await openConfirm(this.dialog, {
      title: `Remove ${vm.title}?`,
      message: vm.origin
        ? 'It leaves your baseline. The Destination impact it came from stays realised.'
        : 'It leaves your baseline and every projection from now on.',
      confirmLabel: 'Remove',
      destructive: true,
    });
    if (!confirmed) {
      return;
    }
    this.busy.set(vm.id);
    const error = await this.store.removeItem(vm.kind, vm.id);
    this.busy.set(null);
    this.toast.show(error ?? `${vm.title} removed`);
  }

  protected async addImpact(goalId?: string): Promise<void> {
    const vm = this.vm();
    if (!vm) {
      return;
    }
    const saved = await openImpactDialog(this.dialog, {
      impact: null,
      goals: vm.goals,
      goalId,
      defaultCurrency: vm.defaultCurrency,
      save: (draft) => this.store.createImpact(draft),
    });
    if (saved) {
      this.toast.show('Money impact added');
    }
  }

  protected async editImpact(vm: ImpactVm): Promise<void> {
    const saved = await openImpactDialog(this.dialog, {
      impact: vm.impact,
      goals: [],
      defaultCurrency: vm.impact.money.currency,
      save: (draft) => this.store.updateImpact(vm.impact, toImpactPatch(vm.impact, draft)),
    });
    if (saved) {
      this.toast.show('Money impact saved');
    }
  }

  protected async realizeImpact(vm: ImpactVm): Promise<void> {
    const confirmed = await openConfirm(this.dialog, {
      title: `Mark ${vm.title} as real?`,
      message:
        'It becomes part of your baseline and can no longer be changed here. One-time costs and liabilities are only marked.',
      confirmLabel: 'Mark as real',
    });
    if (!confirmed) {
      return;
    }
    this.busy.set(vm.id);
    const error = await this.store.realizeImpact(vm.impact);
    this.busy.set(null);
    this.toast.show(error ?? `${vm.title} is now in your baseline`);
  }

  protected async deleteImpact(vm: ImpactVm): Promise<void> {
    const confirmed = await openConfirm(this.dialog, {
      title: `Delete ${vm.title}?`,
      message: vm.realized
        ? 'The impact goes; the baseline item it created stays, because it is real.'
        : 'It leaves this Destination and every scenario that uses it.',
      confirmLabel: 'Delete',
      destructive: true,
    });
    if (!confirmed) {
      return;
    }
    this.busy.set(vm.id);
    const error = await this.store.deleteImpact(vm.impact);
    this.busy.set(null);
    this.toast.show(error ?? `${vm.title} deleted`);
  }

  private findItem(kind: BaselineKind, id: string) {
    const baseline = this.store.value()?.baseline;
    const list =
      kind === 'income'
        ? baseline?.incomeSources
        : kind === 'expense'
          ? baseline?.expenses
          : baseline?.savingPositions;
    return list?.find((item) => item.id === id) ?? null;
  }
}
