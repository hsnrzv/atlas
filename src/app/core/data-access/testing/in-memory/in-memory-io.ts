import { map, type Observable } from 'rxjs';
import type { InMemoryPlanState } from './in-memory-plan-state';
import type { FakeResponder } from './fake-responder';

/** A read with the `FAKE_MODE` mode; errors thrown by `read` reach the subscriber. */
export function fakeRead<T>(
  responder: FakeResponder,
  resource: string,
  read: () => T,
): Observable<T> {
  return responder
    .respond<() => T>(
      resource,
      () => read,
      () => read,
    )
    .pipe(map((value) => value()));
}

/** A write that runs after the simulated latency, so a failed mode never changes the session state. */
export function fakeWrite<T>(
  responder: FakeResponder,
  state: InMemoryPlanState,
  apply: () => T,
): Observable<T> {
  return responder
    .respond<() => T>(
      state.nextWrite(),
      () => apply,
      () => apply,
    )
    .pipe(map((run) => run()));
}
