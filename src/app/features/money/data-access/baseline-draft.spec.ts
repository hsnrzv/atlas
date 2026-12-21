import { testBaseline } from '../testing/money.fixture';
import { itemFieldErrors, toBaselineDraft, withItem, withoutItem } from './baseline-draft';

describe('baseline draft', () => {
  it('keeps every item with its id and leaves the origin link to the backend', () => {
    const draft = toBaselineDraft(testBaseline());
    expect(draft.expenses).toEqual([
      {
        id: 'exp-1',
        name: null,
        category: 'RENT',
        money: { amount: '1100.00', currency: 'EUR' },
        frequency: 'MONTHLY',
        effectiveFrom: '2026-01-01',
      },
    ]);
    expect(draft.incomeSources.map((item) => item.id)).toEqual(['inc-1']);
    expect(draft.savingPositions.map((item) => item.id)).toEqual(['sav-1']);
  });

  it('replaces an item by id in place and adds a new one at the end', () => {
    const baseline = testBaseline();
    const replaced = withItem(baseline, 'income', {
      ...toBaselineDraft(baseline).incomeSources[0],
      money: { amount: '3400.00', currency: 'EUR' },
    });
    expect(replaced.index).toBe(0);
    expect(replaced.draft.incomeSources).toHaveLength(1);
    expect(replaced.draft.incomeSources[0].money.amount).toBe('3400.00');

    const added = withItem(baseline, 'expense', {
      id: null,
      category: 'GROCERIES',
      money: { amount: '300', currency: 'EUR' },
      frequency: 'MONTHLY',
      effectiveFrom: '2026-12-01',
    });
    expect(added.index).toBe(1);
    expect(added.draft.expenses.map((item) => item.category)).toEqual(['RENT', 'GROCERIES']);
    expect(added.draft.incomeSources).toHaveLength(1);
  });

  it('removes one item and keeps the other lists', () => {
    const draft = withoutItem(testBaseline(), 'saving', 'sav-1');
    expect(draft.savingPositions).toEqual([]);
    expect(draft.expenses).toHaveLength(1);
  });

  it('keeps only the field errors of the edited item, keyed by its own fields', () => {
    expect(
      itemFieldErrors(
        {
          'expenses[1].money.amount': 'must be positive',
          'expenses[0].money.amount': 'other item',
          'incomeSources[1].name': 'other list',
        },
        'expense',
        1,
      ),
    ).toEqual({ 'money.amount': 'must be positive' });
  });
});
