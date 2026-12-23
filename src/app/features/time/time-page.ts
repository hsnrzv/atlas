import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, LOCALE_ID, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import type { WriteFailure } from '../../core/data-access/data-error';
import { TIME } from '../../core/layout/navigation';
import type {
  AvailabilityEntry,
  CapacityCommitment,
  TimePlanEntry,
} from '../../core/models/capacity';
import { AtlasIcon } from '../../shared/icons/atlas-icon';
import { openConfirm } from '../../shared/ui/confirm-dialog/confirm-dialog';
import { AtlasDestinationPicker } from '../../shared/ui/destination-picker/destination-picker';
import { AtlasFeedbackState } from '../../shared/ui/feedback-state/feedback-state';
import { AtlasPageHeader } from '../../shared/ui/page-header/page-header';
import { AtlasPlanAlert } from '../../shared/ui/plan-alert/plan-alert';
import { AtlasToast } from '../../shared/ui/toast/atlas-toast';
import { keepHeadingFocus } from '../../shared/utils/heading-focus';
import { openAvailabilityDialog } from './components/availability-dialog/availability-dialog';
import { openCommitmentDialog } from './components/commitment-dialog/commitment-dialog';
import { openTimePlanDialog } from './components/time-plan-dialog/time-plan-dialog';
import { AtlasWeekSummary } from './components/week-summary/week-summary';
import { replaceEntry, TimeStore } from './data-access/time.store';
import {
  availabilityLines,
  commitmentLines,
  nodeOptions,
  planLines,
  toWeekSummaryVm,
  type TimeLineVm,
} from './data-access/time.view-model';

/** A listed entry with its Edit and Delete actions, so one template renders all three lists. */
interface ActionLineVm extends TimeLineVm<unknown> {
  edit(): void;
  remove(): void;
}

const withActions = (
  line: TimeLineVm<unknown>,
  edit: () => void,
  remove: () => void,
): ActionLineVm => ({ ...line, edit, remove });

const sameDay = (a: AvailabilityEntry, b: AvailabilityEntry) => a.effectiveFrom === b.effectiveFrom;
const samePlan = (a: TimePlanEntry, b: TimePlanEntry) =>
  a.nodeId === b.nodeId && a.periodFrom === b.periodFrom;

/**
 * Time (F6-6; API `capacity`, ADR-0006): the backend's week summary with conflicts as warnings, and the availability,
 * commitments and Destination time plans it is calculated from. The page formats minutes; it never adds them up.
 */
@Component({
  selector: 'atlas-time-page',
  imports: [
    AtlasDestinationPicker,
    AtlasFeedbackState,
    AtlasIcon,
    AtlasPageHeader,
    AtlasPlanAlert,
    AtlasWeekSummary,
    MatButton,
    NgTemplateOutlet,
  ],
  templateUrl: './time-page.html',
  styleUrl: './time-page.scss',
})
export class TimePage {
  protected readonly title = TIME.label;
  protected readonly store = inject(TimeStore);
  private readonly dialog = inject(MatDialog);
  private readonly toast = inject(AtlasToast);
  private readonly locale = inject(LOCALE_ID);

  /** A failed delete, kept on screen until dismissed. */
  protected readonly alert = signal<string | null>(null);
  /**
   * The first week summary and the settings below it appear together, whichever arrives first, so neither pushes
   * the other's content around (CLS); errors show at once.
   */
  protected readonly weekState = computed(() =>
    this.store.summary.state() === 'ready' && this.store.setup.state() === 'loading'
      ? 'loading'
      : this.store.summary.state(),
  );
  protected readonly setupState = computed(() =>
    this.store.setup.state() === 'ready' && this.store.summary.state() === 'loading'
      ? 'loading'
      : this.store.setup.state(),
  );
  protected readonly week = computed(() => {
    const summary = this.store.summary.value();
    return summary ? toWeekSummaryVm(summary, this.locale) : null;
  });
  protected readonly availability = computed(() =>
    availabilityLines(this.store.setup.value()?.availability.entries ?? [], this.locale).map(
      (line) =>
        withActions(
          line,
          () => this.editAvailability(line.item),
          () => this.deleteAvailability(line.item, `Availability ${line.title}`),
        ),
    ),
  );
  protected readonly commitments = computed(() =>
    commitmentLines(this.store.setup.value()?.commitments ?? [], this.locale).map((line) =>
      withActions(
        line,
        () => this.editCommitment(line.item),
        () => this.deleteCommitment(line.item),
      ),
    ),
  );
  protected readonly destinations = computed(() =>
    this.store.destinations().map((goal) => ({ id: goal.id, title: goal.title })),
  );
  protected readonly goalTitle = computed(
    () => this.destinations().find((goal) => goal.id === this.store.goalId())?.title ?? '',
  );
  protected readonly plan = computed(() => {
    const state = this.store.plan();
    return state
      ? planLines(state.plan.entries, state.nodes, this.locale).map((line) =>
          withActions(
            line,
            () => this.editPlan(line.item),
            () => this.deletePlan(line.item, line.title),
          ),
        )
      : null;
  });

  constructor() {
    this.store.enter();
    keepHeadingFocus(this.weekState);
  }

  protected editAvailability(entry: AvailabilityEntry | null): void {
    const seen = this.store.setup.value()?.availability;
    if (seen) {
      void openAvailabilityDialog(this.dialog, {
        initial: entry,
        save: (next) =>
          this.saved(
            this.store.saveAvailability(
              (entries) =>
                [...replaceEntry(entries, entry, next, sameDay)].sort((a, b) =>
                  a.effectiveFrom.localeCompare(b.effectiveFrom),
                ),
              seen,
            ),
            'Availability saved',
          ),
      });
    }
  }

  protected async deleteAvailability(entry: AvailabilityEntry, title: string): Promise<void> {
    const seen = this.store.setup.value()?.availability;
    if (seen && (await this.confirm('Delete availability?', title))) {
      this.deleted(
        await this.store.saveAvailability(
          (entries) => entries.filter((item) => !sameDay(item, entry)),
          seen,
        ),
        'Availability deleted',
      );
    }
  }

  protected editCommitment(commitment: CapacityCommitment | null): void {
    void openCommitmentDialog(this.dialog, {
      initial: commitment,
      save: (draft) =>
        this.saved(
          commitment
            ? this.store.updateCommitment(commitment, draft)
            : this.store.createCommitment(draft),
          'Commitment saved',
        ),
    });
  }

  protected async deleteCommitment(commitment: CapacityCommitment): Promise<void> {
    if (await this.confirm('Delete commitment?', commitment.title)) {
      this.deleted(await this.store.deleteCommitment(commitment), 'Commitment deleted');
    }
  }

  protected editPlan(entry: TimePlanEntry | null): void {
    const state = this.store.plan();
    if (state) {
      void openTimePlanDialog(this.dialog, {
        goalTitle: this.goalTitle(),
        nodeOptions: nodeOptions(state.nodes),
        initial: entry,
        save: (next) =>
          this.saved(
            this.store.savePlan(
              (entries) => replaceEntry(entries, entry, next, samePlan),
              state.plan,
            ),
            'Time plan saved',
          ),
      });
    }
  }

  protected async deletePlan(entry: TimePlanEntry, title: string): Promise<void> {
    const state = this.store.plan();
    if (state && (await this.confirm('Delete this time plan?', title))) {
      this.deleted(
        await this.store.savePlan(
          (entries) => entries.filter((item) => !samePlan(item, entry)),
          state.plan,
        ),
        'Time plan deleted',
      );
    }
  }

  private async saved(
    result: Promise<WriteFailure | null>,
    message: string,
  ): Promise<WriteFailure | null> {
    const failure = await result;
    if (!failure) {
      this.toast.show(message);
    }
    return failure;
  }

  private deleted(failure: WriteFailure | null, message: string): void {
    this.alert.set(failure?.message ?? null);
    if (!failure) {
      this.toast.show(message);
    }
  }

  private confirm(title: string, item: string): Promise<boolean> {
    return openConfirm(this.dialog, {
      title,
      message: `${item} will be removed from your Time. The week summary is recalculated.`,
      confirmLabel: 'Delete',
      destructive: true,
    });
  }
}
