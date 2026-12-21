import { testBaseline, testGoals, testImpact } from '../testing/money.fixture';
import { toMoneyVm } from './money.view-model';

const squash = (value: string) => value.replace(/\s+/g, ' ');

describe('toMoneyVm', () => {
  it('describes each baseline item in its own currency', () => {
    const vm = toMoneyVm(testBaseline(), [], testGoals(), 'en-US');
    const [income, expenses, savings] = vm.sections;
    expect(income.items[0]).toMatchObject({
      id: 'inc-1',
      kind: 'income',
      title: 'Salary',
      amount: '€3,200.00',
      origin: null,
    });
    expect(squash(income.items[0].detail)).toBe(
      'Employment · Net · Monthly · from January 1, 2026',
    );
    expect(expenses.items[0]).toMatchObject({
      title: 'Rent',
      origin: 'Realised from a Destination impact',
    });
    expect(squash(savings.items[0].detail)).toBe(
      'Emergency reserve · Balance · on November 1, 2026',
    );
    expect(vm.defaultCurrency).toBe('EUR');
  });

  it('groups impacts by Destination and marks realised ones', () => {
    const vm = toMoneyVm(
      testBaseline(),
      [
        testImpact(),
        testImpact({ id: 'imp-2', title: 'Shoes', goalId: 'goal-2', state: 'REALIZED' }),
        testImpact({ id: 'imp-3', goalId: 'goal-gone' }),
      ],
      testGoals(),
      'en-US',
    );
    expect(vm.impactGroups.map((group) => [group.goalTitle, group.goalLink])).toEqual([
      ['Earn a master’s degree', '/destinations/goal-1'],
      ['Run a marathon', '/destinations/goal-2'],
      ['Archived Destination', null],
    ]);
    const [course] = vm.impactGroups[0].items;
    expect(course).toMatchObject({
      title: 'Course fees',
      summary: 'Expense · Planned',
      amount: '€250.00 · Monthly',
      notes: 'Part-time tuition',
      realized: false,
    });
    expect(squash(course.period)).toBe('January 2027 – December 2027');
    expect(vm.impactGroups[1].items[0].realized).toBe(true);
  });

  it('starts in EUR before anything is entered', () => {
    const vm = toMoneyVm(
      { version: 0, incomeSources: [], expenses: [], savingPositions: [] },
      [],
      [],
      'en-US',
    );
    expect(vm.defaultCurrency).toBe('EUR');
    expect(vm.sections.every((section) => section.items.length === 0)).toBe(true);
  });
});
