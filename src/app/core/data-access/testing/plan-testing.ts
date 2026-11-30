import { HttpBackend } from '@angular/common/http';
import { LOCALE_ID, type EnvironmentProviders, type Provider } from '@angular/core';
import { ATLAS_HTTP_RETRY } from '../http/api-config';
import { HttpGoalRepository } from '../http/http-goal.repository';
import {
  HttpAwardRepository,
  HttpConnectionRepository,
  HttpDashboardRepository,
  HttpOnboardingRepository,
  HttpTimelineRepository,
} from '../http/http-read.repositories';
import { provideAtlasHttp } from '../http/provide-atlas-http';
import { InMemoryAwardRepository } from './in-memory/in-memory-award.repository';
import { InMemoryConnectionRepository } from './in-memory/in-memory-connection.repository';
import { InMemoryDashboardRepository } from './in-memory/in-memory-dashboard.repository';
import { InMemoryGoalRepository } from './in-memory/in-memory-goal.repository';
import { InMemoryOnboardingRepository } from './in-memory/in-memory-onboarding.repository';
import { FAKE_MODE, type FakeMode } from './in-memory/fake-responder';
import { InMemoryTimelineRepository } from './in-memory/in-memory-timeline.repository';
import { AwardRepository } from '../ports/award.repository';
import { ConnectionRepository } from '../ports/connection.repository';
import { DashboardRepository } from '../ports/dashboard.repository';
import { GoalRepository } from '../ports/goal.repository';
import { OnboardingRepository } from '../ports/onboarding.repository';
import { TimelineRepository } from '../ports/timeline.repository';
import { FakeAtlasApi } from './fake-atlas-api';

export { FAKE_LATENCY_MS } from './in-memory/fake-responder';
export { SAMPLE_GOAL_ID, SAMPLE_NODE_IDS } from './in-memory/fixture-plan';
export type { FakeMode };
export { FakeAtlasApi };

/** Which adapter serves the ports: the in-memory fakes, or the HTTP adapters against {@link FakeAtlasApi}. */
export type TestAdapter = 'in-memory' | 'http';

/** Both adapters, for `describe.each(TEST_ADAPTERS)`: gate 8 runs the same specs against each. */
export const TEST_ADAPTERS: readonly TestAdapter[] = ['in-memory', 'http'];

/**
 * Spec-only providers: the adapters of every port in the given fake mode, so page and store specs render the fixture
 * plan without importing `in-memory/**` themselves. With `adapter: 'http'` the ports use the production HTTP adapters,
 * the real interceptor (retries off, so timing matches the fakes) and {@link FakeAtlasApi} as the backend. Application
 * code never imports this file, so it never reaches a bundle.
 */
export function providePlanTesting(
  mode: FakeMode = 'sample',
  adapter: TestAdapter = 'in-memory',
): (Provider | EnvironmentProviders)[] {
  const shared: Provider[] = [
    { provide: FAKE_MODE, useValue: mode },
    { provide: LOCALE_ID, useValue: 'en-US' },
  ];
  if (adapter === 'http') {
    return [
      ...shared,
      provideAtlasHttp(),
      FakeAtlasApi,
      { provide: HttpBackend, useExisting: FakeAtlasApi },
      { provide: ATLAS_HTTP_RETRY, useValue: { count: 0, delayMs: 0 } },
      { provide: GoalRepository, useExisting: HttpGoalRepository },
      { provide: DashboardRepository, useExisting: HttpDashboardRepository },
      { provide: TimelineRepository, useExisting: HttpTimelineRepository },
      { provide: ConnectionRepository, useExisting: HttpConnectionRepository },
      { provide: AwardRepository, useExisting: HttpAwardRepository },
      { provide: OnboardingRepository, useExisting: HttpOnboardingRepository },
    ];
  }
  return [
    ...shared,
    { provide: GoalRepository, useExisting: InMemoryGoalRepository },
    { provide: DashboardRepository, useExisting: InMemoryDashboardRepository },
    { provide: TimelineRepository, useExisting: InMemoryTimelineRepository },
    { provide: ConnectionRepository, useExisting: InMemoryConnectionRepository },
    { provide: AwardRepository, useExisting: InMemoryAwardRepository },
    { provide: OnboardingRepository, useExisting: InMemoryOnboardingRepository },
  ];
}
