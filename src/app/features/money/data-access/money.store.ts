import { Injectable, inject } from '@angular/core';
import { firstValueFrom, forkJoin, type Observable } from 'rxjs';
import {
  isVersionConflict,
  writeFailure,
  type WriteFailure,
} from '../../../core/data-access/data-error';
import { FinanceRepository, GoalRepository } from '../../../core/data-access/ports';
import { readModel } from '../../../core/data-access/read-model';
import type { GoalImpact, GoalImpactDraft, GoalImpactPatch } from '../../../core/models/finance';
import type {
  BaselineItemInput,
  BaselineKind,
} from '../components/baseline-item-dialog/baseline-item-dialog';
import { itemFieldErrors, withItem, withoutItem } from './baseline-draft';

/**
 * Money read model (F6-4): the owner's baseline, every Destination impact and the Destinations they belong to. The
 * baseline is one versioned aggregate, so every item edit sends the whole baseline with its version.
 */
@Injectable()
export class MoneyStore {
  private readonly finance = inject(FinanceRepository);
  private readonly goals = inject(GoalRepository);

  private readonly model = readModel(() =>
    forkJoin({
      baseline: this.finance.baseline(),
      impacts: this.finance.impacts(),
      goals: this.goals.list(),
    }),
  );

  readonly value = this.model.value;
  readonly state = this.model.state;
  readonly refreshing = this.model.refreshing;
  readonly enter = this.model.enter;
  readonly retry = this.model.retry;

  /** Adds (no `id`) or replaces one baseline item; field errors are keyed by the item's own fields. */
  async saveItem(kind: BaselineKind, item: BaselineItemInput): Promise<WriteFailure | null> {
    const baseline = this.model.value()?.baseline;
    if (!baseline) {
      return { message: 'Money is still loading. Try again in a moment.', fieldErrors: {} };
    }
    const { draft, index } = withItem(baseline, kind, item);
    const failure = await this.write(this.finance.saveBaseline(draft, baseline.version));
    return (
      failure && { ...failure, fieldErrors: itemFieldErrors(failure.fieldErrors, kind, index) }
    );
  }

  async removeItem(kind: BaselineKind, id: string): Promise<string | null> {
    const baseline = this.model.value()?.baseline;
    if (!baseline) {
      return 'Money is still loading. Try again in a moment.';
    }
    const failure = await this.write(
      this.finance.saveBaseline(withoutItem(baseline, kind, id), baseline.version),
    );
    return failure?.message ?? null;
  }

  createImpact(draft: GoalImpactDraft): Promise<WriteFailure | null> {
    return this.write(this.finance.createImpact(draft));
  }

  updateImpact(impact: GoalImpact, patch: GoalImpactPatch): Promise<WriteFailure | null> {
    return this.write(this.finance.updateImpact(impact, patch));
  }

  async deleteImpact(impact: GoalImpact): Promise<string | null> {
    return (await this.write(this.finance.deleteImpact(impact)))?.message ?? null;
  }

  /** Makes a planned impact actual: the backend adds its baseline item (none for one-time costs and liabilities). */
  async realizeImpact(impact: GoalImpact): Promise<string | null> {
    return (await this.write(this.finance.realizeImpact(impact)))?.message ?? null;
  }

  private async write(request: Observable<unknown>): Promise<WriteFailure | null> {
    try {
      await firstValueFrom(request, { defaultValue: undefined });
      this.model.retry();
      return null;
    } catch (error) {
      if (isVersionConflict(error)) {
        this.model.retry();
      }
      return writeFailure(error);
    }
  }
}
