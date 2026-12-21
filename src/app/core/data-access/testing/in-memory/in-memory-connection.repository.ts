import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import type { ConnectionImpact, GoalConnection } from '../../../models/connection';
import { ConnectionRepository } from '../../ports/connection.repository';
import { fakeRead } from './in-memory-io';
import { InMemoryPlanState } from './in-memory-plan-state';
import { FakeResponder } from './fake-responder';
import { SAMPLE_GOAL_ID } from './fixture-plan';

/**
 * The sample's planned tuition fees (Figma page 09 Selected relationship): a goal impact the owner entered, still
 * `PLANNED`, so the connection is unverified. Spec-only.
 */
export const SAMPLE_FINANCE_IMPACT: ConnectionImpact = {
  impactId: 'impact-tuition',
  goalId: SAMPLE_GOAL_ID,
  title: 'Tuition fees',
  category: 'EXPENSE',
  state: 'PLANNED',
  money: { amount: '1500.00', currency: 'EUR' },
  frequency: 'QUARTERLY',
  effectiveFrom: { date: '2027-10-01', precision: 'MONTH' },
  effectiveTo: null,
  notes: 'Programme choice and funding are still open; the fee is the published estimate.',
};

/**
 * Spec-only Connections adapter (F2-9, FQ-15): one association per Destination with its primary and secondary
 * dimensions, plus the sample's goal impact on Finance (BE-6.21). Never referenced by production builds.
 */
@Injectable({ providedIn: 'root' })
export class InMemoryConnectionRepository extends ConnectionRepository {
  private readonly responder = inject(FakeResponder);
  private readonly state = inject(InMemoryPlanState);

  connections(): Observable<readonly GoalConnection[]> {
    return fakeRead(this.responder, 'connections', () =>
      this.state.goals
        .filter((goal) => goal.status !== 'ARCHIVED')
        .flatMap((goal): GoalConnection[] => {
          const base = { goalId: goal.id, goalTitle: goal.title, verified: true, impact: null };
          const associations: GoalConnection[] = [
            {
              ...base,
              id: `${goal.id}:${goal.primaryAreaKey}`,
              areaKey: goal.primaryAreaKey,
              kind: 'ASSOCIATION',
              primary: true,
            },
            ...goal.secondaryAreas.map((area) => ({
              ...base,
              id: `${goal.id}:${area.areaKey}`,
              areaKey: area.areaKey,
              kind: 'ASSOCIATION' as const,
              primary: false,
            })),
          ];
          return goal.id === SAMPLE_GOAL_ID
            ? [
                ...associations,
                {
                  id: `${goal.id}:IMPACT:${SAMPLE_FINANCE_IMPACT.impactId}`,
                  goalId: goal.id,
                  goalTitle: goal.title,
                  areaKey: 'FINANCE',
                  kind: 'POSSIBLE_IMPACT',
                  primary: false,
                  verified: false,
                  impact: SAMPLE_FINANCE_IMPACT,
                },
              ]
            : associations;
        }),
    );
  }
}
