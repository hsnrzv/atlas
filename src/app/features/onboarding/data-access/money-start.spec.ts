import { EMPTY_MONEY_START, firstOfMonth, moneyStartField, toMoneyStartDraft } from './money-start';

describe('money start', () => {
  it('sends nothing while every amount is blank', () => {
    expect(toMoneyStartDraft({ ...EMPTY_MONEY_START, income: '  ' }, '2026-11-01')).toBeNull();
  });

  it('turns the typed figures into monthly baseline items from the given month', () => {
    const draft = toMoneyStartDraft(
      { currency: 'eur', income: '3200', basis: 'NET', expenses: ' 2100.50 ', savings: '' },
      '2026-11-01',
    );

    expect(draft).toEqual({
      incomeSources: [
        {
          name: 'Monthly income',
          kind: 'OTHER',
          basis: 'NET',
          money: { amount: '3200', currency: 'EUR' },
          frequency: 'MONTHLY',
          effectiveFrom: '2026-11-01',
        },
      ],
      expenses: [
        {
          name: 'Monthly living costs',
          category: 'OTHER',
          money: { amount: '2100.50', currency: 'EUR' },
          frequency: 'MONTHLY',
          effectiveFrom: '2026-11-01',
        },
      ],
      savingPositions: [],
    });
    expect(
      toMoneyStartDraft({ ...EMPTY_MONEY_START, savings: '400' }, '2026-11-01')?.savingPositions,
    ).toEqual([
      {
        name: 'Monthly savings',
        category: 'OTHER',
        kind: 'CONTRIBUTION',
        money: { amount: '400', currency: 'EUR' },
        frequency: 'MONTHLY',
        effectiveFrom: '2026-11-01',
      },
    ]);
  });

  it('starts on the first day of the current month', () => {
    expect(firstOfMonth(new Date(2026, 10, 16))).toBe('2026-11-01');
    expect(firstOfMonth(new Date(2027, 0, 31))).toBe('2027-01-01');
  });

  it('points backend field errors at the form fields', () => {
    expect(moneyStartField('payload.incomeSources[0].money.amount')).toBe('income');
    expect(moneyStartField('payload.expenses[0].money.currency')).toBe('currency');
    expect(moneyStartField('payload.incomeSources[0].basis')).toBe('basis');
    expect(moneyStartField('payload.savingPositions[0].effectiveFrom')).toBe('savings');
    expect(moneyStartField('payload.expenses')).toBeNull();
    expect(moneyStartField('payload')).toBeNull();
  });
});
