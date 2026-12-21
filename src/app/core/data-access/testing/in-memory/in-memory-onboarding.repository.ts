import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import type {
  Onboarding,
  OnboardingAreas,
  OnboardingFinancialBaseline,
  OnboardingStep,
  OnboardingStepKey,
} from '../../../models/onboarding';
import { OnboardingRepository } from '../../ports/onboarding.repository';
import { fakeRead, fakeWrite } from './in-memory-io';
import { InMemoryPlanState } from './in-memory-plan-state';
import { FakeResponder } from './fake-responder';

/** Fixed completion time of the sample user's onboarding. */
const SAMPLE_ONBOARDED_AT = '2026-11-01T08:30:00Z';

/**
 * Spec-only onboarding fake (F3-4, API-CONTRACT §9.3). `FAKE_MODE` `new` starts a first visit (Flow A); every other
 * mode is a user who finished setup. Never referenced by production builds.
 */
@Injectable({ providedIn: 'root' })
export class InMemoryOnboardingRepository extends OnboardingRepository {
  private readonly responder = inject(FakeResponder);
  private readonly state = inject(InMemoryPlanState);
  private current: Onboarding =
    this.responder.mode === 'new'
      ? {
          status: 'NOT_STARTED',
          steps: [{ key: 'areas', status: 'NOT_STARTED' }],
          completedAt: null,
        }
      : {
          status: 'COMPLETED',
          steps: [{ key: 'areas', status: 'COMPLETED' }],
          completedAt: SAMPLE_ONBOARDED_AT,
        };
  /** Last saved focus areas, kept for "Run setup again". */
  areas: OnboardingAreas | null = null;
  /** Last baseline saved through the `financial-baseline` step. */
  financialBaseline: OnboardingFinancialBaseline | null = null;

  onboarding(): Observable<Onboarding> {
    return fakeRead(this.responder, 'onboarding', () => this.current);
  }

  saveAreas(areas: OnboardingAreas | null): Observable<Onboarding> {
    return fakeWrite(this.responder, this.state, () => {
      this.areas = areas;
      return this.saveStep('areas', !!areas);
    });
  }

  saveFinancialBaseline(baseline: OnboardingFinancialBaseline | null): Observable<Onboarding> {
    return fakeWrite(this.responder, this.state, () => {
      if (baseline) {
        this.financialBaseline = baseline;
      }
      return this.saveStep('financial-baseline', !!baseline);
    });
  }

  complete(): Observable<Onboarding> {
    return fakeWrite(this.responder, this.state, () =>
      this.set({
        status: 'COMPLETED',
        steps: this.current.steps.map((step): OnboardingStep =>
          step.status === 'NOT_STARTED' ? { ...step, status: 'SKIPPED' } : step,
        ),
        completedAt: this.state.now(),
      }),
    );
  }

  reopen(): Observable<Onboarding> {
    return fakeWrite(this.responder, this.state, () =>
      this.set({ status: 'IN_PROGRESS', completedAt: null }),
    );
  }

  private saveStep(key: OnboardingStepKey, completed: boolean): Onboarding {
    const step: OnboardingStep = { key, status: completed ? 'COMPLETED' : 'SKIPPED' };
    const others = this.current.steps.filter((item) => item.key !== key);
    return this.set({
      status: this.current.status === 'COMPLETED' ? 'COMPLETED' : 'IN_PROGRESS',
      steps: [...others, step],
    });
  }

  private set(patch: Partial<Onboarding>): Onboarding {
    this.current = { ...this.current, ...patch };
    return this.current;
  }
}
