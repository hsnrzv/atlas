import {
  formatMinutes,
  isNegativeAmount,
  isZeroAmount,
  labelOptions,
  monthText,
  plannedPeriodText,
} from './finance-format';

describe('finance-format', () => {
  it('formats whole minutes as hours and minutes', () => {
    expect(formatMinutes(0)).toBe('0 h');
    expect(formatMinutes(45)).toBe('45 min');
    expect(formatMinutes(120)).toBe('2 h');
    expect(formatMinutes(270)).toBe('4 h 30 min');
    expect(formatMinutes(-90)).toBe('−1 h 30 min');
  });

  it('names a YYYY-MM month and keeps an unreadable value as is', () => {
    expect(monthText('2027-01', 'en-US')).toBe('January 2027');
    expect(monthText('soon', 'en-US')).toBe('soon');
  });

  it('states a planned period with its own precision', () => {
    const from = { date: '2027-10-01', precision: 'MONTH' } as const;
    expect(plannedPeriodText(from, null, 'en-US')).toBe('From October 2027');
    expect(plannedPeriodText(from, { date: '2028-01-01', precision: 'YEAR' }, 'en-US')).toBe(
      'October 2027 – 2028',
    );
  });

  it('reads the sign of a decimal string', () => {
    expect(isNegativeAmount('-12.50')).toBe(true);
    expect(isNegativeAmount('0.00')).toBe(false);
  });

  it('reads a zero amount from its digits', () => {
    expect(['0', '0.00', '-0.00', ' 0.0 '].every(isZeroAmount)).toBe(true);
    expect(['0.01', '-10.00', '100'].some(isZeroAmount)).toBe(false);
  });

  it('turns a label record into select options in order', () => {
    expect(labelOptions({ A: 'Alpha', B: 'Beta' })).toEqual([
      { value: 'A', label: 'Alpha' },
      { value: 'B', label: 'Beta' },
    ]);
  });
});
