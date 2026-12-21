import type { GoalConnection } from '../../../core/models/connection';
import type { GoalSummary } from '../../../core/models/goal';
import {
  connectRequest,
  countPhrase,
  selectedLabel,
  selectedRelationships,
  toConnectionsVm,
  type ConnectionsFilters,
} from './connections.view-model';

const ALL: ConnectionsFilters = { relationship: 'all', dimension: null };

const goal = {
  id: 'g1',
  title: 'Master’s degree',
  primaryAreaKey: 'CAREER',
  status: 'ACTIVE',
  targetDate: null,
  progress: { percent: '20.0', countedWeight: '2', totalWeight: '10' },
  nextAvailableNode: null,
  reward: null,
} as unknown as GoalSummary;

const association: GoalConnection = {
  id: 'g1:CAREER',
  goalId: 'g1',
  goalTitle: 'Master’s degree',
  areaKey: 'CAREER',
  kind: 'ASSOCIATION',
  primary: true,
  verified: true,
  impact: null,
};

const impact: GoalConnection = {
  id: 'g1:IMPACT:i1',
  goalId: 'g1',
  goalTitle: 'Master’s degree',
  areaKey: 'FINANCE',
  kind: 'POSSIBLE_IMPACT',
  primary: false,
  verified: false,
  impact: {
    impactId: 'i1',
    goalId: 'g1',
    title: 'Tuition fees',
    category: 'EXPENSE',
    state: 'PLANNED',
    money: { amount: '1500.00', currency: 'EUR' },
    frequency: 'QUARTERLY',
    effectiveFrom: { date: '2027-10-01', precision: 'MONTH' },
    effectiveTo: null,
    notes: 'Fees are an estimate.',
  },
};

describe('connections view model', () => {
  it('counts in words', () => {
    expect(countPhrase(1, 'destination')).toBe('One destination');
    expect(countPhrase(2, 'relationship')).toBe('Two relationships');
    expect(countPhrase(14, 'relationship')).toBe('14 relationships');
  });

  it('builds the graph with the backend progress and solid or dashed lines', () => {
    const vm = toConnectionsVm([association, impact], [goal], ALL, 'en-US');

    expect(vm.heading).toBe('One destination. Two relationships.');
    // Every Life Dimension is a target, so a Destination can be connected to a new one.
    expect(vm.nodes.map((node) => node.label)).toEqual([
      'Master’s degree · 20%',
      'Career',
      'Finance',
      'Health',
      'Love',
      'Passion',
      'Friendship',
      'Family',
    ]);
    expect(vm.nodes.find((node) => node.id === 'area:HEALTH')?.accessibleName).toBe(
      'Health, no relationships',
    );
    expect(vm.edges.map((edge) => edge.line)).toEqual(['solid', 'dashed']);
    expect(vm.noSelection).toBe(
      'No relationship selected. Career is the primary assignment; Finance is an unverified possible impact.',
    );
    expect(vm.contexts[0].line).toBe('Active · Career · 20% · 2 of 10 steps complete');
  });

  it('resolves a connect gesture from a Destination to a Life Dimension', () => {
    const vm = toConnectionsVm([association, impact], [goal], ALL, 'en-US');

    expect(connectRequest(vm, 'goal:g1', 'area:HEALTH')).toEqual({
      goalId: 'g1',
      goalTitle: 'Master’s degree',
      areaKey: 'HEALTH',
      dimensionLabel: 'Health',
    });
    expect(connectRequest(vm, 'goal:unknown', 'area:HEALTH')).toBeNull();
    expect(connectRequest(vm, 'goal:g1', 'area:NOPE')).toBeNull();
  });

  it('shows the goal impact as the backend sends it', () => {
    const vm = toConnectionsVm([impact], [goal], ALL, 'en-US');
    const [relationship] = vm.relationships;

    expect(relationship.kindLabel).toBe('Possible impact · illustrative / unverified');
    expect(relationship.title).toBe('Tuition fees');
    expect(relationship.summary).toMatch(/^Expense · Planned\. /);
    expect(relationship.facts).toEqual([
      { label: 'Amount', value: '€1,500.00' },
      { label: 'Frequency', value: 'Quarterly' },
      { label: 'Period', value: 'From October 2027' },
    ]);
    expect(relationship.assumptions).toBe('Fees are an estimate.');
  });

  it('shows a closed period and no assumptions without notes', () => {
    const closed: GoalConnection = {
      ...impact,
      verified: true,
      impact: {
        ...impact.impact!,
        state: 'COMMITTED',
        effectiveTo: { date: '2028-09-30', precision: 'MONTH' },
        notes: null,
      },
    };
    const [relationship] = toConnectionsVm([closed], [goal], ALL, 'en-US').relationships;

    expect(relationship.kindLabel).toBe('Possible impact · confirmed');
    expect(relationship.facts[2]).toEqual({
      label: 'Period',
      value: 'October 2027 – September 2028',
    });
    expect(relationship.assumptions).toBeNull();
  });

  it('filters by relationship and dimension', () => {
    const associations = toConnectionsVm(
      [association, impact],
      [goal],
      {
        relationship: 'association',
        dimension: null,
      },
      'en-US',
    );
    expect(associations.relationships.map((item) => item.id)).toEqual(['g1:CAREER']);

    const none = toConnectionsVm(
      [association, impact],
      [goal],
      {
        relationship: 'association',
        dimension: 'FINANCE',
      },
      'en-US',
    );
    expect(none.filteredOut).toBe(true);
    expect(none.dimensionOptions.map((option) => option.value)).toEqual(['CAREER', 'FINANCE']);
  });

  it('selects the relationships of a node', () => {
    const vm = toConnectionsVm([association, impact], [goal], ALL, 'en-US');

    expect(selectedRelationships(vm, 'area:FINANCE').map((item) => item.id)).toEqual([
      'g1:IMPACT:i1',
    ]);
    expect(selectedRelationships(vm, 'goal:g1')).toHaveLength(2);
    expect(selectedLabel(vm, 'area:FINANCE')).toBe('Finance');
    expect(selectedRelationships(vm, null)).toEqual([]);
  });
});
