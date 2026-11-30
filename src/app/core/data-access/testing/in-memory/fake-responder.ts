import { inject, Injectable, InjectionToken } from '@angular/core';
import { NEVER, Observable, defer, delay, of, switchMap, throwError, timer } from 'rxjs';
import { AtlasDataError } from '../../data-error';

/**
 * How the in-memory fakes answer, so specs can render every page state:
 * - `sample` (default): the fixture plan (`fixture-plan.ts`).
 * - `empty`: no Destinations yet.
 * - `loading`: never answers.
 * - `error`: every request fails.
 * - `refresh-error`: the first request per resource succeeds, later ones fail (Error state with the last saved plan).
 * - `new`: a first visit (Flow A): onboarding not completed and no Destinations.
 */
export type FakeMode = 'sample' | 'empty' | 'loading' | 'error' | 'refresh-error' | 'new';

/** The mode of the fakes in a spec; `providePlanTesting(mode)` sets it. */
export const FAKE_MODE = new InjectionToken<FakeMode>('FAKE_MODE', {
  providedIn: 'root',
  factory: () => 'sample',
});

/** Simulated network latency, so loading states are visible. */
export const FAKE_LATENCY_MS = 400;

@Injectable({ providedIn: 'root' })
export class FakeResponder {
  readonly mode: FakeMode = inject(FAKE_MODE);
  private readonly requests = new Map<string, number>();

  /** Answers `resource` with latency and the selected mode. Factories run per request (fresh objects). */
  respond<T>(resource: string, sample: () => T, empty: () => T): Observable<T> {
    return defer(() => {
      const request = (this.requests.get(resource) ?? 0) + 1;
      this.requests.set(resource, request);
      switch (this.mode) {
        case 'loading':
          return NEVER;
        case 'error':
          return this.fail<T>();
        case 'refresh-error':
          return request === 1 ? this.succeed(sample) : this.fail<T>();
        case 'empty':
          return this.succeed(empty);
        default:
          return this.succeed(sample);
      }
    });
  }

  private succeed<T>(value: () => T): Observable<T> {
    return of(null).pipe(
      delay(FAKE_LATENCY_MS),
      switchMap(() => of(value())),
    );
  }

  private fail<T>(): Observable<T> {
    return timer(FAKE_LATENCY_MS).pipe(
      switchMap(() =>
        throwError(() => new AtlasDataError(`Simulated failure (${this.mode}).`, 'network')),
      ),
    );
  }
}
