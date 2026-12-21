import { computed, Injectable, inject, linkedSignal, signal } from '@angular/core';
import { forkJoin, lastValueFrom, map, of, type Observable } from 'rxjs';
import {
  isVersionConflict,
  VERSION_CONFLICT_MESSAGE,
  writeFailure,
  type WriteFailure,
} from '../../../core/data-access/data-error';
import { CapacityRepository, GoalRepository } from '../../../core/data-access/ports';
import type { Versioned } from '../../../core/data-access/ports/finance.repository';
import { readModel, type ReadModel } from '../../../core/data-access/read-model';
import type {
  AvailabilityEntry,
  CapacityAvailability,
  CapacityCommitment,
  CapacityCommitmentDraft,
  CapacityTimePlan,
  TimePlanEntry,
} from '../../../core/models/capacity';
import type { GoalId, GoalSummary } from '../../../core/models/goal';
import type { GoalNode } from '../../../core/models/goal-node';
import type { IsoDate } from '../../../core/models/planned-date';
import { shiftDays } from './time.view-model';

export interface TimeSetup {
  readonly availability: CapacityAvailability;
  readonly commitments: readonly CapacityCommitment[];
  readonly goals: readonly GoalSummary[];
}

export interface TimePlanState {
  readonly plan: CapacityTimePlan;
  readonly nodes: readonly GoalNode[];
}

/** Changes a whole list (availability, time plan entries) that is saved as one versioned aggregate. */
export type ListChange<T> = (entries: readonly T[]) => readonly T[];

/** Replaces the entry `same` as `original`, or appends `next` for a new entry (or one changed elsewhere). */
export function replaceEntry<T>(
  entries: readonly T[],
  original: T | null,
  next: T,
  same: (a: T, b: T) => boolean,
): readonly T[] {
  const index = original ? entries.findIndex((entry) => same(entry, original)) : -1;
  return index < 0 ? [...entries, next] : entries.map((entry, i) => (i === index ? next : entry));
}

/**
 * Time (F6-6, API `capacity`): the backend's week summary, availability, commitments and per-Destination time
 * plans. Every total comes from the backend; after each write the summary reloads. Versioned writes send the version
 * the user saw; after a `412` they use the reloaded one (frontend.md §7).
 */
@Injectable()
export class TimeStore {
  private readonly capacity = inject(CapacityRepository);
  private readonly goals = inject(GoalRepository);
  private readonly conflicted = new Set<string>();

  /** `null` is the backend's current week. */
  readonly weekOf = signal<IsoDate | null>(null);
  readonly summary = readModel(
    (weekOf: IsoDate | null) => this.capacity.summary(weekOf),
    () => this.weekOf(),
  );

  readonly setup = readModel<TimeSetup>(() =>
    forkJoin({
      availability: this.capacity.availability(),
      commitments: this.capacity.commitments(),
      goals: this.goals.list(),
    }),
  );

  readonly destinations = computed(() =>
    (this.setup.value()?.goals ?? []).filter((goal) => goal.status !== 'ARCHIVED'),
  );
  /** The Destination whose time plan is shown; the first one until the user picks another. */
  readonly goalId = linkedSignal<readonly GoalSummary[], GoalId | null>({
    source: this.destinations,
    computation: (goals, previous) =>
      previous && goals.some((goal) => goal.id === previous.value)
        ? previous.value
        : (goals[0]?.id ?? null),
  });
  private readonly planModel = readModel<TimePlanState | null, GoalId | null>(
    (goalId) =>
      goalId
        ? forkJoin({
            plan: this.capacity.plan(goalId),
            nodes: this.goals.tree(goalId).pipe(map((tree) => tree.nodes)),
          })
        : of(null),
    () => this.goalId(),
  );
  readonly planState = this.planModel.state;
  /** The chosen Destination's plan; `null` while another Destination's plan is still shown. */
  readonly plan = computed(() => {
    const value = this.planModel.value();
    return value && value.plan.goalId === this.goalId() ? value : null;
  });

  enter(): void {
    this.summary.enter();
    this.setup.enter();
    this.planModel.enter();
  }

  retry(): void {
    this.summary.retry();
    this.setup.retry();
    this.planModel.retry();
  }

  retryPlan(): void {
    this.planModel.retry();
  }

  showWeek(step: -1 | 0 | 1): void {
    const start = this.summary.value()?.weekStart;
    this.weekOf.set(step === 0 || !start ? null : shiftDays(start, step * 7));
  }

  /** Applies `change` to the entries the user saw, or to the reloaded ones after a version conflict. */
  saveAvailability(
    change: ListChange<AvailabilityEntry>,
    seen: CapacityAvailability,
  ): Promise<WriteFailure | null> {
    return this.write('availability', this.setup, (conflicted) => {
      const base = (conflicted && this.setup.value()?.availability) || seen;
      return this.capacity.saveAvailability(change(base.entries), base.version);
    });
  }

  createCommitment(draft: CapacityCommitmentDraft): Promise<WriteFailure | null> {
    return this.write(null, this.setup, () => this.capacity.createCommitment(draft));
  }

  updateCommitment(
    commitment: Versioned,
    draft: CapacityCommitmentDraft,
  ): Promise<WriteFailure | null> {
    return this.write(`commitment:${commitment.id}`, this.setup, (conflicted) =>
      this.capacity.updateCommitment(this.latestCommitment(commitment, conflicted), draft),
    );
  }

  deleteCommitment(commitment: Versioned): Promise<WriteFailure | null> {
    return this.write(`commitment:${commitment.id}`, this.setup, (conflicted) =>
      this.capacity.deleteCommitment(this.latestCommitment(commitment, conflicted)),
    );
  }

  savePlan(
    change: ListChange<TimePlanEntry>,
    seen: CapacityTimePlan,
  ): Promise<WriteFailure | null> {
    return this.write(`plan:${seen.goalId}`, this.planModel, (conflicted) => {
      const latest = this.plan()?.plan;
      const base = conflicted && latest?.goalId === seen.goalId ? latest : seen;
      return this.capacity.savePlan(seen.goalId, change(base.entries), base.version);
    });
  }

  private latestCommitment(commitment: Versioned, conflicted: boolean): Versioned {
    const latest = this.setup.value()?.commitments.find((item) => item.id === commitment.id);
    return conflicted && latest ? { id: latest.id, version: latest.version } : commitment;
  }

  private async write(
    key: string | null,
    model: ReadModel<unknown>,
    request: (conflicted: boolean) => Observable<unknown>,
  ): Promise<WriteFailure | null> {
    try {
      await lastValueFrom(request(key !== null && this.conflicted.has(key)), {
        defaultValue: undefined,
      });
    } catch (error) {
      if (isVersionConflict(error)) {
        if (key) {
          this.conflicted.add(key);
        }
        model.retry();
        return { message: VERSION_CONFLICT_MESSAGE, fieldErrors: {} };
      }
      return writeFailure(error);
    }
    if (key) {
      this.conflicted.delete(key);
    }
    model.retry();
    this.summary.retry();
    return null;
  }
}
