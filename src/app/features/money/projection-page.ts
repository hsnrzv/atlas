import { Component, computed, inject, LOCALE_ID, signal } from '@angular/core';
import { FormField, form, maxLength, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MONEY } from '../../core/layout/navigation';
import { openConfirm } from '../../shared/ui/confirm-dialog/confirm-dialog';
import { AtlasFeedbackState } from '../../shared/ui/feedback-state/feedback-state';
import { AtlasIconButton } from '../../shared/ui/icon-button/icon-button';
import { AtlasPageHeader } from '../../shared/ui/page-header/page-header';
import { AtlasToast } from '../../shared/ui/toast/atlas-toast';
import { keepHeadingFocus } from '../../shared/utils/heading-focus';
import { AtlasMoneyNav } from './components/money-nav/money-nav';
import { AtlasProjectionTable } from './components/projection-table/projection-table';
import { openScenarioDialog } from './components/scenario-dialog/scenario-dialog';
import { DEFAULT_MONTHS, ProjectionStore } from './data-access/projection.store';
import {
  BASELINE_ONLY,
  startMonthOptions,
  toImpactChoices,
  toProjectionVm,
  toScenarioVms,
  toSnapshotVms,
  type ScenarioVm,
  type SnapshotVm,
} from './data-access/projection.view-model';

const MONTH_OPTIONS = [6, 12, 24, 36, 60, 120];
const LABEL_MAX = 200;

/**
 * Money projection (F6-5): the backend's month-by-month cash flow for the baseline, committed impacts and an
 * optional scenario, per currency, with the inputs and assumptions behind it. Scenarios and saved projections are
 * managed here; a saved projection opens in place of the live one.
 */
@Component({
  selector: 'atlas-projection-page',
  imports: [
    AtlasFeedbackState,
    AtlasIconButton,
    AtlasMoneyNav,
    AtlasPageHeader,
    AtlasProjectionTable,
    FormField,
    MatButton,
    MatError,
    MatFormField,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
  ],
  templateUrl: './projection-page.html',
  styleUrl: './projection-page.scss',
})
export class ProjectionPage {
  protected readonly title = MONEY.label;
  protected readonly baselineOnly = BASELINE_ONLY;
  protected readonly monthOptions = MONTH_OPTIONS;
  protected readonly store = inject(ProjectionStore);
  private readonly dialog = inject(MatDialog);
  private readonly toast = inject(AtlasToast);
  private readonly locale = inject(LOCALE_ID);

  protected readonly startOptions = startMonthOptions(new Date(), this.locale);
  private readonly thisMonth = this.startOptions[12].value;

  protected readonly busy = signal<string | null>(null);
  protected readonly saving = signal(false);
  protected readonly snapshotModel = signal({ label: '' });
  protected readonly snapshotForm = form(this.snapshotModel, (path) => {
    maxLength(path.label, LABEL_MAX, { message: `Keep the label under ${LABEL_MAX} characters.` });
  });

  protected readonly scenarioId = computed(() => this.store.query().scenarioId ?? '');
  protected readonly from = computed(() => this.store.query().from ?? this.thisMonth);
  protected readonly months = computed(() => this.store.query().months ?? DEFAULT_MONTHS);

  protected readonly viewing = computed(() => {
    const snapshot = this.store.viewing();
    return snapshot ? (this.snapshots().find((vm) => vm.id === snapshot.id) ?? null) : null;
  });
  protected readonly projection = computed(() => {
    const value = this.store.value();
    if (!value) {
      return null;
    }
    const projection = this.store.viewing()?.projection ?? value.projection;
    return toProjectionVm(projection, value.goals, this.locale);
  });
  protected readonly scenarios = computed(() =>
    toScenarioVms(this.store.value()?.scenarios ?? [], this.store.query().scenarioId),
  );
  protected readonly snapshots = computed(() =>
    toSnapshotVms(this.store.value()?.snapshots ?? [], this.store.viewing()?.id, this.locale),
  );

  constructor() {
    this.store.enter();
    keepHeadingFocus(this.store.state);
  }

  protected labelError(): string | null {
    const state = this.snapshotForm.label();
    return state.invalid() ? (state.errors()[0]?.message ?? null) : null;
  }

  protected setScenario(scenarioId: string): void {
    this.store.setQuery({ scenarioId: scenarioId || null });
  }

  protected setFrom(from: string): void {
    this.store.setQuery({ from: from === this.thisMonth ? null : from });
  }

  protected setMonths(months: number): void {
    this.store.setQuery({ months });
  }

  protected async saveSnapshot(event: Event): Promise<void> {
    event.preventDefault();
    await submit(this.snapshotForm, {
      action: async () => {
        this.saving.set(true);
        const failure = await this.store
          .saveSnapshot(this.snapshotModel().label.trim() || null)
          .finally(() => this.saving.set(false));
        if (failure) {
          this.toast.show(failure.message);
          return undefined;
        }
        this.snapshotForm().reset({ label: '' });
        this.toast.show('Projection saved');
        return undefined;
      },
    });
  }

  protected async addScenario(): Promise<void> {
    const saved = await openScenarioDialog(this.dialog, {
      scenario: null,
      impacts: this.impactChoices(),
      save: (draft) => this.store.createScenario(draft),
    });
    if (saved) {
      this.toast.show('Scenario created');
    }
  }

  protected async editScenario(vm: ScenarioVm): Promise<void> {
    const saved = await openScenarioDialog(this.dialog, {
      scenario: vm.scenario,
      impacts: this.impactChoices(),
      save: (draft) => this.store.replaceScenario(vm.scenario, draft),
    });
    if (saved) {
      this.toast.show('Scenario saved');
    }
  }

  protected async deleteScenario(vm: ScenarioVm): Promise<void> {
    const confirmed = await openConfirm(this.dialog, {
      title: `Delete ${vm.name}?`,
      message: 'Its impacts stay with their Destinations. Saved projections keep their figures.',
      confirmLabel: 'Delete',
      destructive: true,
    });
    if (!confirmed) {
      return;
    }
    this.busy.set(vm.id);
    const error = await this.store.deleteScenario(vm.scenario);
    this.busy.set(null);
    this.toast.show(error ?? `${vm.name} deleted`);
  }

  protected async openSnapshot(vm: SnapshotVm): Promise<void> {
    this.busy.set(vm.id);
    const error = await this.store.openSnapshot(vm.snapshot);
    this.busy.set(null);
    if (error) {
      this.toast.show(error);
    }
  }

  protected closeSnapshot(): void {
    this.store.viewing.set(null);
  }

  protected async deleteSnapshot(vm: SnapshotVm): Promise<void> {
    const confirmed = await openConfirm(this.dialog, {
      title: `Delete ${vm.title}?`,
      message: 'The saved figures go. Your baseline, impacts and scenarios stay.',
      confirmLabel: 'Delete',
      destructive: true,
    });
    if (!confirmed) {
      return;
    }
    this.busy.set(vm.id);
    const error = await this.store.deleteSnapshot(vm.snapshot);
    this.busy.set(null);
    this.toast.show(error ?? 'Saved projection deleted');
  }

  private impactChoices() {
    const value = this.store.value();
    return value ? toImpactChoices(value.impacts, value.goals, this.locale) : [];
  }
}
