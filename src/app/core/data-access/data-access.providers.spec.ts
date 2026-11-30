import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { ATLAS_ENVIRONMENT, AtlasEnvironment } from '../config/atlas-environment';
import { provideAtlasData } from './data-access.providers';
import { HttpGoalRepository } from './http/http-goal.repository';
import {
  HttpAwardRepository,
  HttpConnectionRepository,
  HttpDashboardRepository,
  HttpOnboardingRepository,
  HttpTimelineRepository,
} from './http/http-read.repositories';
import { AwardRepository } from './ports/award.repository';
import { ConnectionRepository } from './ports/connection.repository';
import { DashboardRepository } from './ports/dashboard.repository';
import { GoalRepository } from './ports/goal.repository';
import { OnboardingRepository } from './ports/onboarding.repository';
import { TimelineRepository } from './ports/timeline.repository';

function setup() {
  TestBed.configureTestingModule({
    providers: [
      provideAtlasData(),
      provideHttpClientTesting(),
      {
        provide: ATLAS_ENVIRONMENT,
        useValue: { devTools: true, companionArt: false, auth: false } satisfies AtlasEnvironment,
      },
    ],
  });
}

describe('provideAtlasData', () => {
  it('binds every port to its HTTP adapter', () => {
    setup();
    expect(TestBed.inject(DashboardRepository)).toBeInstanceOf(HttpDashboardRepository);
    expect(TestBed.inject(GoalRepository)).toBeInstanceOf(HttpGoalRepository);
    expect(TestBed.inject(TimelineRepository)).toBeInstanceOf(HttpTimelineRepository);
    expect(TestBed.inject(ConnectionRepository)).toBeInstanceOf(HttpConnectionRepository);
    expect(TestBed.inject(AwardRepository)).toBeInstanceOf(HttpAwardRepository);
    expect(TestBed.inject(OnboardingRepository)).toBeInstanceOf(HttpOnboardingRepository);
  });

  it('talks to the backend through the Atlas interceptor', async () => {
    setup();
    const result = firstValueFrom(TestBed.inject(GoalRepository).get('g-1'));
    const request = TestBed.inject(HttpTestingController).expectOne('/api/v1/goals/g-1');
    expect(request.request.headers.get('Accept')).toContain('application/json');
    request.flush({ code: 'RESOURCE_NOT_FOUND' }, { status: 404, statusText: 'Not Found' });
    await expect(result).rejects.toMatchObject({ reason: 'not-found', code: 'RESOURCE_NOT_FOUND' });
  });
});
