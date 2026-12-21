import {
  testGoals,
  testImpact,
  testProjection,
  testScenario,
  testSnapshot,
} from '../testing/money.fixture';
import {
  shortMonth,
  startMonthOptions,
  toImpactChoices,
  toProjectionVm,
  toScenarioVms,
  toSnapshotVms,
} from './projection.view-model';

describe('projection view model', () => {
  it('formats one table per currency with the backend figures', () => {
    const vm = toProjectionVm(testProjection(), testGoals(), 'en-US');
    expect(vm.heading).toBe('2 months from January 2027');
    expect(vm.scenario).toBe('Baseline and committed impacts');
    expect(vm.tables).toHaveLength(1);
    const [table] = vm.tables;
    expect(table.caption).toBe('In EUR');
    expect(table.months).toEqual(['Jan 2027', 'Feb 2027']);
    expect(table.rows.map((row) => row.label)).toEqual([
      'Income',
      'Expenses',
      'Savings',
      'Destination income',
      'Destination costs',
      'Net',
      'Net after savings',
    ]);
    const net = table.rows[5];
    expect(net.result).toBe(true);
    expect(net.cells).toEqual([
      { text: '€1,850.00', negative: false },
      { text: '-€1,350.00', negative: true },
    ]);
    expect(net.total).toEqual({ text: '€500.00', negative: false });
    expect(vm.assumptions).toEqual(['Amounts are not adjusted for inflation.']);
  });

  it('splits counted and left-out inputs and names them', () => {
    const vm = toProjectionVm(
      testProjection({ scenario: { id: 'scn-1', version: 1, name: 'Study abroad' } }),
      testGoals(),
      'en-US',
    );
    expect(vm.scenario).toBe('Scenario: Study abroad');
    expect(vm.counted).toEqual([
      { id: 'exp-1', name: 'Rent', detail: 'Expenses', amount: '€1,100.00' },
    ]);
    expect(vm.excluded).toHaveLength(1);
    expect(vm.excluded[0].name).toBe('Course fees');
    expect(vm.excluded[0].detail).toMatch(/^Earn a master’s degree · Planned · /);
  });

  it('lists scenarios and saved projections', () => {
    expect(toScenarioVms([testScenario()], 'scn-1')).toEqual([
      expect.objectContaining({
        name: 'Study abroad',
        detail: '1 Destination impact',
        notes: 'Scholarship covers rent',
        selected: true,
      }),
    ]);
    const [labelled, untitled] = toSnapshotVms(
      [testSnapshot(), testSnapshot({ id: 'snp-2', label: null, scenarioName: null })],
      'snp-2',
      'en-US',
    );
    expect(labelled.title).toBe('Before the move');
    expect(labelled.detail).toMatch(
      /^Scenario: Study abroad · 2 months from January 2027 · saved Nov 2, 2026/,
    );
    expect(labelled.viewing).toBe(false);
    expect(untitled.title).toMatch(/^Saved Nov 2, 2026/);
    expect(untitled.detail).toBe('Baseline and committed impacts · 2 months from January 2027');
    expect(untitled.viewing).toBe(true);
  });

  it('offers impacts that are not realised yet', () => {
    const choices = toImpactChoices(
      [testImpact(), testImpact({ id: 'imp-2', state: 'REALIZED' })],
      testGoals(),
      'en-US',
    );
    expect(choices.map((choice) => choice.id)).toEqual(['imp-1']);
    expect(choices[0].label).toBe('Earn a master’s degree · Course fees · €250.00 · Planned');
  });

  it('labels months', () => {
    expect(shortMonth('2027-01', 'en-US')).toBe('Jan 2027');
    const options = startMonthOptions(new Date(2026, 10, 15), 'en-US');
    expect(options).toHaveLength(37);
    expect(options[0].value).toBe('2025-11');
    expect(options[12]).toEqual({ value: '2026-11', label: 'November 2026' });
    expect(options[36].value).toBe('2028-11');
  });
});
