import type { Provider } from '@angular/core';
import { HttpCapacityRepository, HttpFinanceRepository } from './http/http-finance.repositories';
import { HttpGoalRepository } from './http/http-goal.repository';
import {
  HttpAwardRepository,
  HttpConnectionRepository,
  HttpDashboardRepository,
  HttpOnboardingRepository,
  HttpTimelineRepository,
} from './http/http-read.repositories';
import { AwardRepository } from './ports/award.repository';
import { CapacityRepository } from './ports/capacity.repository';
import { ConnectionRepository } from './ports/connection.repository';
import { DashboardRepository } from './ports/dashboard.repository';
import { FinanceRepository } from './ports/finance.repository';
import { GoalRepository } from './ports/goal.repository';
import { OnboardingRepository } from './ports/onboarding.repository';
import { TimelineRepository } from './ports/timeline.repository';

/**
 * The data source of every build: the HTTP adapters (F4-1). The development server reaches the local backend through
 * `proxy.conf.json`; demo data lives only in the backend's local stage (frontend.md §6.2).
 */
export function dataSourceProviders(): Provider[] {
  return [
    { provide: DashboardRepository, useExisting: HttpDashboardRepository },
    { provide: GoalRepository, useExisting: HttpGoalRepository },
    { provide: TimelineRepository, useExisting: HttpTimelineRepository },
    { provide: ConnectionRepository, useExisting: HttpConnectionRepository },
    { provide: AwardRepository, useExisting: HttpAwardRepository },
    { provide: OnboardingRepository, useExisting: HttpOnboardingRepository },
    { provide: FinanceRepository, useExisting: HttpFinanceRepository },
    { provide: CapacityRepository, useExisting: HttpCapacityRepository },
  ];
}
