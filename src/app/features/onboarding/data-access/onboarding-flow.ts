import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import type { WriteFailure } from '../../../core/data-access/data-error';
import { FinanceRepository } from '../../../core/data-access/ports/finance.repository';
import { MY_ATLAS } from '../../../core/layout/navigation';
import type { OnboardingAreas, OnboardingFinancialBaseline } from '../../../core/models/onboarding';
import { OnboardingStore } from '../../../core/onboarding/onboarding.store';

const failure = (message: string | null): WriteFailure | null =>
  message ? { message, fieldErrors: {} } : null;

/**
 * Welcome and setup actions (F3-4, Figma flow A). Every path ends on My Atlas with onboarding completed; skipped
 * steps stay skipped and can be run again from Settings.
 */
@Injectable()
export class OnboardingFlow {
  private readonly store = inject(OnboardingStore);
  private readonly finance = inject(FinanceRepository);
  private readonly router = inject(Router);
  readonly busy = signal(false);
  readonly error = signal<string | null>(null);
  /**
   * The setup offers its money step (F6-3) only while the baseline is empty: the step replaces the whole baseline,
   * so after a reopen from Settings it must not overwrite what the owner keeps on the Money page.
   */
  readonly moneyStepOffered = signal(false);

  async checkMoneyStep(): Promise<void> {
    try {
      const baseline = await firstValueFrom(this.finance.baseline());
      const items =
        baseline.incomeSources.length + baseline.expenses.length + baseline.savingPositions.length;
      this.moneyStepOffered.set(items === 0);
    } catch {
      this.moneyStepOffered.set(false);
    }
  }

  /**
   * "Continue": saves the chosen areas (none skips the step) and the starting money figures (none leaves that step
   * untouched), then completes onboarding. Resolves to the failure, whose field errors the setup form shows.
   */
  finish(
    areas: OnboardingAreas | null,
    baseline: OnboardingFinancialBaseline | null = null,
  ): Promise<WriteFailure | null> {
    return this.run(async () => {
      const areasFailure = failure(await this.store.saveAreas(areas));
      if (areasFailure) {
        return areasFailure;
      }
      const moneyFailure = baseline ? await this.store.saveFinancialBaseline(baseline) : null;
      return moneyFailure ?? failure(await this.store.complete());
    });
  }

  /** "Skip for now": completes onboarding without saving anything. */
  async skip(): Promise<void> {
    await this.run(async () => failure(await this.store.complete()));
  }

  private async run(action: () => Promise<WriteFailure | null>): Promise<WriteFailure | null> {
    if (this.busy()) {
      return null;
    }
    this.busy.set(true);
    this.error.set(null);
    const result = await action();
    this.busy.set(false);
    this.error.set(result?.message ?? null);
    if (!result) {
      await this.router.navigateByUrl(MY_ATLAS.path);
    }
    return result;
  }
}
