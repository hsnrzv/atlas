import { inject, Injectable } from '@angular/core';
import { map, type Observable, of, switchMap } from 'rxjs';
import type { Goal, GoalId, GoalSummary, SecondaryArea } from '../../models/goal';
import type {
  GoalDependency,
  GoalDraft,
  GoalQuery,
  GoalSort,
  NodeDraft,
  NodePatch,
} from '../../models/goal-commands';
import type { GoalNode, GoalTree, NodeId } from '../../models/goal-node';
import type { GoalNote } from '../../models/goal-note';
import { GoalRepository } from '../ports/goal.repository';
import type {
  ApiQuery,
  ApiResponse,
  DependencyRequest,
  GoalAreasRequest,
  GoalWriteRequest,
  NodeCreateRequest,
  NodePatchRequest,
  NoteCreateRequest,
  NotePatchRequest,
  RewardRequest,
} from './api-types';
import { AtlasApi } from './atlas-api';

/** `sort` of `GET /goals` per list order (API-CONTRACT §6). */
const SORT: Readonly<Record<GoalSort, string>> = {
  targetDate: 'targetDate,asc',
  title: 'title,asc',
  updatedAt: 'updatedAt,desc',
};

function goalBody(draft: GoalDraft): GoalWriteRequest {
  const { title, outcome, description, primaryAreaKey, status, targetDate } = draft;
  const body: GoalWriteRequest = { title, outcome, description, primaryAreaKey, targetDate };
  return status ? { ...body, status } : body;
}

const rewardText = (reward: string | null): string | null => reward?.trim() || null;

/**
 * `/api/v1/goals` and its sub-resources (F4-1, API-CONTRACT §9.5–§9.6). Writes send `If-Match` as API-CONTRACT §7
 * lists them (FQ-21): the goal `ETag` for the goal and its reward, the node `ETag` for a node, the note `ETag` for a
 * note; creates and dependencies send none. The Destination create and the completion send an `Idempotency-Key`
 * (API-CONTRACT §8, F4-3).
 */
@Injectable({ providedIn: 'root' })
export class HttpGoalRepository extends GoalRepository {
  private readonly api = inject(AtlasApi);

  list(query: GoalQuery = {}): Observable<readonly GoalSummary[]> {
    const { sort, status, ...filters } = query;
    const params: ApiQuery<'listGoals'> = {
      ...filters,
      status: status && [status],
      sort: [SORT[sort ?? 'targetDate']],
    };
    return this.api.getAll<ApiResponse<'GoalSummary'>>(['goals'], params);
  }

  get(goalId: GoalId): Observable<Goal> {
    return this.api.get<ApiResponse<'Goal'>>(['goals', goalId]);
  }

  tree(goalId: GoalId): Observable<GoalTree> {
    return this.api.get<ApiResponse<'GoalTree'>>(['goals', goalId, 'tree']);
  }

  /** `POST /goals`, then `PUT …/reward` when the form names one (the reward is its own resource). */
  create(draft: GoalDraft): Observable<Goal> {
    return this.api
      .post<ApiResponse<'Goal'>>(['goals'], goalBody(draft), { idempotent: true })
      .pipe(switchMap((goal) => this.syncReward(goal, draft.reward)));
  }

  /** `PATCH /goals/{goalId}`, then `PUT`/`DELETE …/reward` when the reward text changed. */
  update(goalId: GoalId, version: number, draft: GoalDraft): Observable<Goal> {
    return this.api
      .patch<ApiResponse<'Goal'>>(['goals', goalId], goalBody(draft), { version })
      .pipe(switchMap((goal) => this.syncReward(goal, draft.reward)));
  }

  setSecondaryAreas(
    goalId: GoalId,
    version: number,
    areas: readonly SecondaryArea[],
  ): Observable<Goal> {
    const body: GoalAreasRequest = { secondaryAreas: areas };
    return this.api.patch<ApiResponse<'Goal'>>(['goals', goalId], body, { version });
  }

  archive(goalId: GoalId, version: number): Observable<Goal> {
    return this.api.post<ApiResponse<'Goal'>>(['goals', goalId, 'archive'], null, { version });
  }

  remove(goalId: GoalId, version: number): Observable<void> {
    return this.api.delete(['goals', goalId], { version });
  }

  createNode(goalId: GoalId, draft: NodeDraft): Observable<GoalNode> {
    const { parentId, nodeType, title, outcome, description, dueDate } = draft;
    const body: NodeCreateRequest = { parentId, nodeType, title, outcome, description, dueDate };
    return this.api.post<ApiResponse<'GoalNode'>>(['goals', goalId, 'nodes'], body);
  }

  updateNode(
    goalId: GoalId,
    nodeId: NodeId,
    version: number,
    patch: NodePatch,
  ): Observable<GoalNode> {
    const body: NodePatchRequest = patch;
    return this.api.patch<ApiResponse<'GoalNode'>>(['goals', goalId, 'nodes', nodeId], body, {
      version,
    });
  }

  removeNode(goalId: GoalId, nodeId: NodeId, version: number, cascade: boolean): Observable<void> {
    return this.api.delete(['goals', goalId, 'nodes', nodeId], {
      version,
      query: cascade ? { cascade: true } : undefined,
    });
  }

  completeNode(goalId: GoalId, nodeId: NodeId, version: number): Observable<GoalNode> {
    return this.api.post<ApiResponse<'GoalNode'>>(
      ['goals', goalId, 'nodes', nodeId, 'complete'],
      null,
      {
        version,
        idempotent: true,
      },
    );
  }

  reopenNode(goalId: GoalId, nodeId: NodeId, version: number): Observable<GoalNode> {
    return this.api.post<ApiResponse<'GoalNode'>>(
      ['goals', goalId, 'nodes', nodeId, 'reopen'],
      null,
      {
        version,
      },
    );
  }

  dependencies(goalId: GoalId): Observable<readonly GoalDependency[]> {
    return this.api.getAll<ApiResponse<'GoalDependency'>>(['goals', goalId, 'dependencies']);
  }

  addDependency(
    goalId: GoalId,
    prerequisiteNodeId: NodeId,
    dependentNodeId: NodeId,
  ): Observable<GoalDependency> {
    const body: DependencyRequest = { prerequisiteNodeId, dependentNodeId };
    return this.api.post<ApiResponse<'GoalDependency'>>(['goals', goalId, 'dependencies'], body);
  }

  removeDependency(goalId: GoalId, dependencyId: string): Observable<void> {
    return this.api.delete(['goals', goalId, 'dependencies', dependencyId]);
  }

  /**
   * `GET …/notes?nodeId=` filters on the server (FQ-21). Without `nodeId` the server returns every note of the
   * goal, of which the Destination's own are those without a node.
   */
  notes(goalId: GoalId, nodeId: NodeId | null): Observable<readonly GoalNote[]> {
    if (nodeId) {
      return this.api.getAll<ApiResponse<'GoalNote'>>(['goals', goalId, 'notes'], { nodeId });
    }
    return this.api
      .getAll<ApiResponse<'GoalNote'>>(['goals', goalId, 'notes'])
      .pipe(map((notes) => notes.filter((note) => note.nodeId === null)));
  }

  addNote(goalId: GoalId, nodeId: NodeId | null, body: string): Observable<GoalNote> {
    const request: NoteCreateRequest = { nodeId, body };
    return this.api.post<ApiResponse<'GoalNote'>>(['goals', goalId, 'notes'], request);
  }

  updateNote(goalId: GoalId, noteId: string, version: number, body: string): Observable<GoalNote> {
    const request: NotePatchRequest = { body };
    return this.api.patch<ApiResponse<'GoalNote'>>(['goals', goalId, 'notes', noteId], request, {
      version,
    });
  }

  removeNote(goalId: GoalId, noteId: string, version: number): Observable<void> {
    return this.api.delete(['goals', goalId, 'notes', noteId], { version });
  }

  /**
   * Brings the reward in line with the form and answers with the server's goal. The goal reward has no version of its
   * own; its write is guarded by the goal `ETag` (API-CONTRACT §7, FQ-21).
   */
  private syncReward(goal: Goal, reward: string | null): Observable<Goal> {
    const wanted = rewardText(reward);
    if (wanted === (goal.reward?.description ?? null)) {
      return of(goal);
    }
    const path = ['goals', goal.id, 'reward'];
    const write: Observable<unknown> = wanted
      ? this.api.put<ApiResponse<'RewardResponse'>>(
          path,
          { description: wanted } satisfies RewardRequest,
          {
            version: goal.version,
          },
        )
      : this.api.delete(path, { version: goal.version });
    return write.pipe(switchMap(() => this.get(goal.id)));
  }
}
