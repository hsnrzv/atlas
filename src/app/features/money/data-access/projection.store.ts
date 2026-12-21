import { computed, Injectable, inject, signal } from '@angular/core';
import { firstValueFrom, forkJoin, type Observable } from 'rxjs';
import {
  isVersionConflict,
  writeErrorMessage,
  writeFailure,
  type WriteFailure,
} from '../../../core/data-access/data-error';
import { FinanceRepository, GoalRepository } from '../../../core/data-access/ports';
import { readModel } from '../../../core/data-access/read-model';
import type {
  ProjectionQuery,
  ProjectionSnapshot,
  Scenario,
  ScenarioDraft,
} from '../../../core/models/finance';

export const DEFAULT_MONTHS = 12;

/**
 * Projection read models (F6-5): the projection for the chosen scenario and months, and the owner's scenarios,
 * saved projections and impacts. A saved projection can be opened in place of the live one.
 */
@Injectable()
export class ProjectionStore {
  private readonly finance = inject(FinanceRepository);
  private readonly goals = inject(GoalRepository);

  readonly query = signal<ProjectionQuery>({
    scenarioId: null,
    from: null,
    months: DEFAULT_MONTHS,
  });

  private readonly projection = readModel(
    (query) => this.finance.projection(query),
    () => this.query(),
  );
  private readonly library = readModel(() =>
    forkJoin({
      scenarios: this.finance.scenarios(),
      snapshots: this.finance.snapshots(),
      impacts: this.finance.impacts(),
      goals: this.goals.list(),
    }),
  );

  readonly value = computed(() => {
    const projection = this.projection.value();
    const library = this.library.value();
    return projection && library ? { projection, ...library } : undefined;
  });
  readonly state = computed(() => {
    const states = [this.projection.state(), this.library.state()];
    return states.includes('error') ? 'error' : states.includes('loading') ? 'loading' : 'ready';
  });
  readonly refreshing = this.projection.refreshing;

  /** A saved projection opened instead of the live one. */
  readonly viewing = signal<ProjectionSnapshot | null>(null);

  enter(): void {
    this.projection.enter();
    this.library.enter();
  }

  retry(): void {
    this.projection.retry();
    this.library.retry();
  }

  setQuery(change: Partial<ProjectionQuery>): void {
    this.viewing.set(null);
    this.query.update((query) => ({ ...query, ...change }));
  }

  createScenario(draft: ScenarioDraft): Promise<WriteFailure | null> {
    return this.write(this.finance.createScenario(draft));
  }

  replaceScenario(scenario: Scenario, draft: ScenarioDraft): Promise<WriteFailure | null> {
    return this.write(this.finance.replaceScenario(scenario, draft));
  }

  async deleteScenario(scenario: Scenario): Promise<string | null> {
    const failure = await this.write(this.finance.deleteScenario(scenario));
    if (!failure && this.query().scenarioId === scenario.id) {
      this.setQuery({ scenarioId: null });
    }
    return failure?.message ?? null;
  }

  /** Stores the projection now shown, with the owner's label. */
  saveSnapshot(label: string | null): Promise<WriteFailure | null> {
    return this.write(this.finance.createSnapshot({ ...this.query(), label }));
  }

  async deleteSnapshot(snapshot: ProjectionSnapshot): Promise<string | null> {
    const failure = await this.write(this.finance.deleteSnapshot(snapshot.id));
    if (!failure && this.viewing()?.id === snapshot.id) {
      this.viewing.set(null);
    }
    return failure?.message ?? null;
  }

  /** Loads a saved projection with its figures; resolves to the message to show when it cannot. */
  async openSnapshot(snapshot: ProjectionSnapshot): Promise<string | null> {
    try {
      this.viewing.set(await firstValueFrom(this.finance.snapshot(snapshot.id)));
      return null;
    } catch (error) {
      return writeErrorMessage(error);
    }
  }

  private async write(request: Observable<unknown>): Promise<WriteFailure | null> {
    try {
      await firstValueFrom(request, { defaultValue: undefined });
      this.retry();
      return null;
    } catch (error) {
      if (isVersionConflict(error)) {
        this.library.retry();
      }
      return writeFailure(error);
    }
  }
}
