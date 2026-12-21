import { Component, computed, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { AtlasIcon } from '../../../../shared/icons/atlas-icon';

export interface TimeFigureVm {
  readonly label: string;
  readonly value: string;
  readonly negative: boolean;
}

export interface TimeItemVm {
  readonly key: string;
  readonly title: string;
  readonly value: string;
}

export interface WeekSummaryVm {
  readonly title: string;
  /** How the availability is set for the week, or why it is missing. */
  readonly availability: string;
  readonly figures: readonly TimeFigureVm[];
  readonly commitments: readonly TimeItemVm[];
  readonly plans: readonly TimeItemVm[];
  readonly estimates: readonly TimeItemVm[];
  readonly conflicts: readonly { readonly label: string; readonly message: string }[];
}

/**
 * One week of time as the backend calculated it (F6-6): the figures, what fills the week and the backend's conflict
 * explanations. Conflicts are warnings; they never block a plan.
 */
@Component({
  selector: 'atlas-week-summary',
  imports: [AtlasIcon, MatButton],
  templateUrl: './week-summary.html',
  styleUrl: './week-summary.scss',
})
export class AtlasWeekSummary {
  readonly summary = input.required<WeekSummaryVm>();
  /** The shown week is the current one. */
  readonly current = input(false);
  readonly previous = output();
  readonly next = output();
  readonly thisWeek = output();

  protected readonly lists = computed(() => {
    const summary = this.summary();
    return [
      { title: 'Commitments', items: summary.commitments, empty: 'No commitments this week.' },
      {
        title: 'Planned for Destinations',
        items: summary.plans,
        empty: 'No time plans this week.',
      },
      {
        title: 'Estimated effort without a time plan',
        items: summary.estimates,
        empty: 'Every estimated effort has a time plan.',
      },
    ];
  });
}
